import Sidebar from "@/components/sidebar";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TrendingUp } from "lucide-react";
import ProductsChart from "@/components/products-chart";

export default async function DashboardPage() {
    const user = await getCurrentUser();
    const userId = user.id;

    const [totalProducts, lowStock, allProducts] = await Promise.all([
        prisma.product.count({ where: { userId } }),
        prisma.product.count({
            where: {
                userId,
                lowStockAt: { not: null }, 
                quantity: { lte: 5 },
            },
        }),
        prisma.product.findMany({
            where: { userId },
            select: { price: true, quantity: true, createdAt: true },
        }),
    ])

    const totalValue = allProducts.reduce(
        (sum, product) => sum + Number(product.price) * Number(product.quantity),
        0
    );

    const inStockCount = allProducts.filter((p) => Number(p.quantity) > 5).length;
    const lowStockCount = allProducts.filter(
        (p) => Number(p.quantity) <= 5 && Number(p.quantity) >= 1
    ).length;
    const outOfStockCount = allProducts.filter(
        (p) => Number(p.quantity) === 0
    ).length;

    const inStockPercentage = totalProducts > 0 ? Math.round((inStockCount / totalProducts) * 100) : 0;
    const lowStockPercentage = totalProducts > 0 ? Math.round((lowStockCount / totalProducts) * 100) : 0;
    const outOfStockPercentage = totalProducts > 0 ? Math.round((outOfStockCount / totalProducts) * 100) : 0;

    const now = new Date();
    const weeklyProductsData = []

    for (let i = 11; i >= 0; i--) {
        const weekStart = new Date(now);
        weekStart.setDate(weekStart.getDate() - i * 7);
        weekStart.setHours(0, 0, 0, 0);

        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 6);
        weekEnd.setHours(23, 59, 59, 999);

        const weekLabel = `${String(weekStart.getMonth() + 1).padStart(2, "0")}/${String(weekStart.getDate() + 1).padStart(2, "0")}`;

        const weekProducts = allProducts.filter((product) => {
            const productDate = new Date(product.createdAt)
            return productDate >= weekStart && productDate <= weekEnd;
        });

        weeklyProductsData.push({
            week: weekLabel,
            products: weekProducts.length,
        });
    }

    const recent = await prisma.product.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 5,
    });

    const percentage = inStockPercentage;

    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const progress = (percentage / 100) * circumference;


    return ( 
        <div className="min-h-screen bg-[url('/images/aurorabg.jpg')] bg-cover bg-center bg-no-repeat">
            <Sidebar currentPath="/dashboard" />
            <main className="ml-64 p-8">
                {/*Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-semibold text-white">
                                Dashboard
                            </h1>
                            <p className="text-sm text-[#cdd1c3]">
                                Welcome Back! Here is an overview of your inventory.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Key Metrics */}
                    <div className="bg-[#1f352d]/70 backdrop-blur rounded-lg border border-[#586a5d] p-6">
                        <h2 className="text-lg font-semibold text-white mb-6">
                            Key Metrics
                        </h2>
                        <div className="grid grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#cdd1c3]">
                                    {totalProducts}
                                </div>
                                <div className="text-sm text-[#cdd1c3]">Total Product</div>
                                <div className="flex items-center justify-center mt-1">
                                    <span className="text-x5 text-[#ffd700]">
                                        +{totalProducts}
                                    </span>
                                    <TrendingUp className="w-3 h-3 text-[#ffd700] ml-1" />
                                </div>
                            </div>

                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#cdd1c3]">
                                    ${Number(totalValue).toFixed(0)}
                                </div>
                                <div className="text-sm text-[#cdd1c3]">Total Value</div>
                                <div className="flex items-center justify-center mt-1">
                                    <span className="text-x5 text-[#ffd700]">
                                        ${Number(totalValue).toFixed(0)}
                                    </span>
                                    <TrendingUp className="w-3 h-3 text-[#ffd700] ml-1" />
                                </div>
                            </div>

                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#cdd1c3]">
                                    {lowStock}
                                </div>
                                <div className="text-sm text-[#cdd1c3]">Low Stock</div>
                                <div className="flex items-center justify-center mt-1">
                                    <span className="text-x5 text-[#ffd700]">
                                        +{lowStock}
                                    </span>
                                    <TrendingUp className="w-3 h-3 text-[#ffd700] ml-1" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline Product */}
                    <div className="bg-[#1f352d]/70 backdrop-blur rounded-lg border border-[#586a5d] p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-white mb-6">New Products Launches</h2>
                        </div>
                        <div className="h-48">
                            <ProductsChart data={weeklyProductsData} />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Stock Level */}
                    <div className="bg-[#1f352d]/80 backdrop-blur rounded-lg border border-[#586a5d] p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-white">
                                Stock Levels
                            </h2>
                        </div>
                        <div className="space-y-3">
                            {recent.map((product, key) => {
                                const stockLevel = 
                                    product.quantity === 0 
                                        ? 0 
                                        : product.quantity <= (product.lowStockAt || 5) 
                                        ? 1
                                        : 2;

                                const bgColors = [
                                    "bg-[#FF2800]",
                                    "bg-[#e5de00]",
                                    "bg-[#00ff00]",
                                ];
                                const textColors = [
                                    "text-[#FF2800]",
                                    "text-[#e5de00]",
                                    "text-[#00ff00]",
                                ];
                                return (
                                    <div 
                                    key={key}
                                    className="flex items-center justify-between p-3 rounded-lg border-b border-[#cdd1c3]/30 ">
                                        <div className="flex items-center space-x-3">
                                            <div className={`w-3 h-3 rounded-full ${bgColors[stockLevel]}`} />
                                            <span className="text-sm font-medium text-[#cdd1c3] font-sans">{product.name}</span>
                                        </div>
                                        <div className={`text-sm font-medium font-sans ${textColors[stockLevel]}`}>
                                            {product.quantity} (units)
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Efficiency */}
                    <div className="bg-[#1f352d]/70 backdrop-blur rounded-lg border border-[#586a5d] p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-white">
                                Efficiency
                            </h2>
                        </div>

                        <div className="flex items-center justify-center">
                            <div className="relative w-full max-w-[240px] aspect-square flex items-center justify-center">
                                <svg
                                    className="w-full h-full"
                                    viewBox="0 0 180 180"
                                >
                                    <defs>
                                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#81bc9aff" />
                                            <stop offset="40%" stopColor="#AEEFC5" />
                                            <stop offset="100%" stopColor="#d6f6e7ff" />
                                        </linearGradient>
                                    </defs>

                                    <circle
                                        cx="90"
                                        cy="90"
                                        r="70"
                                        fill="none"
                                        stroke="#2e463d"
                                        strokeWidth="10"
                                    />

                                    <circle
                                        cx="90"
                                        cy="90"
                                        r="70"
                                        fill="none"
                                        stroke="url(#progressGradient)"
                                        strokeWidth="10"
                                        strokeDasharray={circumference}
                                        strokeDashoffset={circumference - progress}
                                        strokeLinecap="round"
                                        transform="rotate(-90 90 90)"
                                    />
                                </svg>

                                <div className="absolute text-center">
                                    <div className="text-2xl font-bold text-[#cdd1c3]">
                                        {percentage}%
                                    </div>
                                    <div className="text-sm text-[#cdd1c3]">In Stock</div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 space-y-2">
                            <div className="flex items-center justify-between text-sm text-white">
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-[#81bc9aff]" />
                                    <span>In Stock ({percentage}%)</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-sm text-white">
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-[#AEEFC5]" />
                                    <span>Low Stock ({lowStockPercentage}%)</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-sm text-white">
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-[#d6f6e7ff]" />
                                    <span>Out of Stock ({outOfStockPercentage}%)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="top-4 font-sans right-6 text-xs text-[#cdd1c3] opacity-70">
                    email: hanifwalian@gmail.com
                </div> 
            </main>
        </div>
    );
}