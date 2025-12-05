import Pagination from "@/components/pagination";
import Sidebar from "@/components/sidebar";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteProduct } from "@/lib/actions/products";

export default async function InventoryPage({
        searchParams
    }: {
        searchParams: Promise<{ q?: string, page?: string }>;
    }) {

    const user = await getCurrentUser();
    const userId = user.id;

    const params = await searchParams;
    const q = (params.q ?? "").trim();
    const page = Math.max(1, Number(params.page ?? 1));
    const pageSize = 10;

    const where = {
        userId,
        ...(q ? { name: { contains: q, mode: "insensitive" as const } } : {}),
    };

    const totalProducts = await prisma.product.findMany({ 
        where,
    });

    const [totalCount, items] = await Promise.all([
        prisma.product.count({where}),
        prisma.product.findMany({
            where,
            orderBy: {createdAt: "desc"},
            skip: (page - 1) * pageSize,
            take: pageSize,
        }),
    ]);

    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    

    return (
        <div className="min-h-screen bg-[url('/images/aurora.jpg')] bg-cover bg-center bg-no-repeat">
            <Sidebar currentPath="/inventory" />
            <main className="ml-64 p-8">
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-semibold text-white">Inventory</h1>
                            <p className="text-sm text-[#cdd1c3]">
                                Manage your product and track inventory levels.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Search Table */}
                    <div className="bg-white/20 rounded-lg border border-gray-200 p-3">
                        <form className="flex gap-2" action="/inventory" method="GET">
                            <input
                                name="q"
                                placeholder="Search Products..."
                                className="
                                    flex-1 
                                    px-4 py-2 
                                    border border-gray-300 
                                    rounded-lg 
                                    text-white placeholder-gray-300
                                    focus:text-white
                                    focus:border-[#586a5d]
                                    focus:outline-none
                                    focus:shadow-[0_0_6px_rgba(104,125,109,0.6)]
                                "
                            />
                            <button className="px-6 py-2 bg-[#2f5747] text-white rounded-lg transition-all duration-200 hover:scale-110">Search</button>
                        </form>
                    </div>
                    {/* Produtcs Table */}
                    <div className="bg-[#1f352d]/40 border border-t-2 border-b-2 border-white/30 overflow-hidden rounded-lg">
                        <table className="w-full">
                            <thead className="bg-[#1f352d]/60 backdrop-blur-sm border-b-3 border-white">
                                <tr className="text-white">
                                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">SKU</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">Price</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">Quantity</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">Low Stock At</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="bg-[#2f5747]/70 backdrop-blur-sm divide-y divide-white/20 border-t-2 border-b-2 border-white">
                                {items.map((product, key) => (
                                    <tr key={key} className="hover:bg-[#1f352d]">
                                        <td className="px-6 py-4 text-sm text-white">
                                            {product.name}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-white">
                                            {product.sku || "-"}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-white">
                                            ${Number(product.price).toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-white">
                                            {product.quantity}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-white">
                                            {product.lowStockAt || "-"}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-white">
                                            <form action={async ( formData: FormData) => {
                                                "use server";
                                                await deleteProduct(formData);
                                            }}>
                                                <input type="hidden" name="id" value={product.id} />
                                                <button className="text-red-500 rounded-lg px-5 py-2 transition-all duration-200 hover:scale-110">
                                                    Delete
                                                </button>
                                            </form>
                                        </td>
                                    </tr>
                                ))}                           
                            </tbody>
                        </table>
                    </div>

                    {totalPages > 1 && 
                    <div className="backdrop-blur-md 
                                    bg-white/10 
                                    border border-white/20 
                                    rounded-xl 
                                    shadow-lg ">
                        <Pagination 
                            currentPage={page}
                            totalPages={totalPages}
                            baseUrl="/inventory"
                            searchParams={{
                                q,
                                pageSize: String(pageSize),
                            }} 
                        />
                    </div>    
                    }
                </div>
            </main>
        </div>
    )
}