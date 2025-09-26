import type { NextAuthConfig } from 'next-auth';

export default {
  pages: {
    signIn: '/auth/login',
    error: '/auth/error', // Página de error (opcional)
    newUser:'/auth/new-account'
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
      const isOnProfile = nextUrl.pathname.startsWith('/profile'); // Agregar esta línea
      const isOnAuth = nextUrl.pathname.startsWith('/auth');
      
      // Si está en dashboard o profile sin login → redirige a login
      if ((isOnDashboard || isOnProfile) && !isLoggedIn) {
        return false; // Redirige a login
      }
      
      // Si está loggeado y trata de ir a /auth/login → redirige a home
      if (isOnAuth && isLoggedIn) {
        return Response.redirect(new URL('/', nextUrl)); // Cambiar a '/' en vez de '/dashboard'
      }
      
      // Para todo lo demás (incluyendo home '/'), permite acceso
      return true;
    },
  },
  providers: [], // Los providers van en auth.ts, no aquí
} as NextAuthConfig;
