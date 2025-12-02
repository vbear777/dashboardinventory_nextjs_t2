import { SignIn } from '@stackframe/stack';
import Link from "next/link";

export default function SignInPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1f352d] to-[#586a5d]">
            <div className="max-w-md w-full space-y-8">
                <SignIn />
                <Link href="/"> Go Back Home</Link>
            </div>
        </div>
    )
}