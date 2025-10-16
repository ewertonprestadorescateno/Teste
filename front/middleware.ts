import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Verificar se o usuário está tentando acessar uma rota protegida
  const { pathname } = request.nextUrl
  
  console.log('Middleware executando para:', pathname)
  
  // Rotas que precisam de autenticação
  const protectedRoutes = ['/dashboard']
  
  // Rotas públicas específicas (exato match)
  const publicRoutes = ['/login']
  
  // Verificar se é a rota raiz
  if (pathname === '/') {
    console.log('Página inicial - verificando autenticação')
    const token = request.cookies.get('auth-token')?.value
    if (token) {
      console.log('Usuário autenticado na página inicial - redirecionando para dashboard')
      return NextResponse.redirect(new URL('/dashboard/orders', request.url))
    } else {
      console.log('Usuário não autenticado - permitindo acesso à página inicial')
      return NextResponse.next()
    }
  }
  
  // Verificar se é uma rota pública específica
  const isPublicRoute = publicRoutes.some(route => pathname === route)
  
  console.log('É rota pública específica?', isPublicRoute)
  
  // Se for uma rota pública específica, permitir acesso
  if (isPublicRoute) {
    console.log('Permitindo acesso a rota pública:', pathname)
    return NextResponse.next()
  }
  
  // Verificar se a rota atual é protegida
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  )
  
  console.log('É rota protegida?', isProtectedRoute)
  
  // Se não for uma rota protegida, permitir acesso
  if (!isProtectedRoute) {
    console.log('Permitindo acesso a rota não protegida:', pathname)
    return NextResponse.next()
  }
  
  // Verificar se o usuário está autenticado
  const token = request.cookies.get('auth-token')?.value
  
  console.log('Token encontrado?', !!token)
  
  // Se não há token, redirecionar para login
  if (!token) {
    console.log('Redirecionando para login:', pathname)
    const loginUrl = new URL('/login', request.url)
    // Adicionar parâmetro para redirecionar após login
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }
  
  // Se há token, permitir acesso
  console.log('Permitindo acesso autenticado:', pathname)
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
