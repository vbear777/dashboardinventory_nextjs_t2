import Sidebar from "@/components/sidebar";

export default function DashboardPage() {
    return ( 
        <div className="min-h-screen bg-[url('/images/aurorabg.jpg')] bg-cover bg-center bg-no-repeat">
            <Sidebar currentPath="/dashboard" />
        </div>
    );
}