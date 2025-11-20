'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getCurrentUser, getUserProfile, hasProAccess, hasEliteAccess } from '@/lib/auth'
import { PlanType } from '@/lib/constants'

export function usePlanGuard(requiredPlan: 'pro' | 'elite') {
  const router = useRouter()
  const [hasAccess, setHasAccess] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function checkAccess() {
      try {
        const user = await getCurrentUser()
        if (!user) {
          router.push('/login')
          return
        }

        const access = requiredPlan === 'elite' 
          ? await hasEliteAccess(user.id)
          : await hasProAccess(user.id)

        if (!access) {
          router.push('/planos')
        }
        
        setHasAccess(access)
      } catch (error) {
        console.error('Error checking plan access:', error)
        router.push('/planos')
      } finally {
        setLoading(false)
      }
    }

    checkAccess()
  }, [requiredPlan, router])

  return { hasAccess, loading }
}

export function useUser() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      try {
        const currentUser = await getCurrentUser()
        if (currentUser) {
          const userProfile = await getUserProfile(currentUser.id)
          setUser(currentUser)
          setProfile(userProfile)
        }
      } catch (error) {
        console.error('Error loading user:', error)
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [])

  return { user, profile, loading }
}
