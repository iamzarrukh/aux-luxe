import { useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';


export default function PageNotFound({}) {
    const location = useLocation();
    const pageName = location.pathname.substring(1);

    const { data: authData, isFetched } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                const user = await base44.auth.me();
                return { user, isAuthenticated: true };
            } catch (error) {
                return { user: null, isAuthenticated: false };
            }
        }
    });
    
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-background">
            <div className="max-w-md w-full text-center space-y-6">
                <h1 className="text-7xl font-light text-muted-foreground/30">404</h1>
                <div className="h-px w-16 bg-border mx-auto"></div>
                <h2 className="text-xl font-light">Page Not Found</h2>
                <p className="text-sm text-muted-foreground">
                    The page you're looking for doesn't exist.
                </p>
                
                {isFetched && authData.isAuthenticated && authData.user?.role === 'admin' && (
                    <div className="p-4 bg-muted rounded-xl text-left">
                        <p className="text-xs text-muted-foreground">
                            <span className="font-medium text-foreground">Admin:</span> This page hasn't been created yet.
                        </p>
                    </div>
                )}
                
                <button 
                    onClick={() => window.location.href = '/'} 
                    className="inline-flex items-center h-11 px-8 text-xs tracking-[0.15em] uppercase font-medium bg-foreground text-background rounded-full hover:opacity-90 transition-opacity"
                >
                    Return Home
                </button>
            </div>
        </div>
    )
}