'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

export default function Sidebar() {
  const path = usePathname()

  const navItems = [
    { name: 'Home', href: '/dashboard' },
    { name: 'Community', href: '/dashboard/feed' },
    { name: 'Challenges', href: '/dashboard/challenges' },
    { name: 'Profile', href: '/dashboard/profile' },
  ]

  return (
    <aside className="w-64 bg-white border-r px-5 pt-2 pb-5 hidden md:block">
      
      {/* Logo */}
      <div className='flex items-end justify-between mb-5'>
        <Image 
                src="/lena.png"
                alt='Lena logo'
                width={100}
                height={20}
                style={{ width: '120px', height: 'auto' }}
            />
         <p className='text-sm text-gray-400 pb-3'>v1.0</p>
       </div>

      {/* Nav */}
      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`block px-3 py-2 rounded-xl text-sm ${
              path === item.href
                ? 'bg-blue-100 text-blue-600'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  )
}