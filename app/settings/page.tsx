import { getCurrentUser } from "@/lib/auth";
import Sidebar from "@/components/sidebar";
import { AccountSettings } from "@stackframe/stack";


export default async function SettingsPage() {
    const user = await getCurrentUser();

    return (
        <div className="min-h-screen bg-[url('/images/yellowknife.jpg')] bg-cover bg-center bg-no-repeat ">
            <Sidebar currentPath="/settings" />

            <main className="ml-64 p-8">
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-semibold text-[#FFFFFF]">
                            Settings
                            </h1>
                            <p className="text-sm text-[#FFFFFF]">
                            Manage your account settings and preferences.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="max-w-6xl">
                    <div className="bg-white rounded-lg border border-gray-200 p-6">
                        <AccountSettings fullPage />
                    </div>
                </div>
            </main>
        </div>
    );
}