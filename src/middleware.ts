import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/about',
  '/pricing',
  '/contact'
])

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    await auth.protect(); // ✅ THIS is correct
  }
})

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!_next|.*\\..*).*)',
    // Always include API routes
    '/(api|trpc)(.*)',
  ],
}
