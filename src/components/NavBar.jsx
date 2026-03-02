import Link from 'next/link'
import React from 'react'

export default function NavBar() {
  return (
    <div>
      <nav>
        <ul className="flex justify-center gap-5">
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link prefetch={false} href={"/posts"}>
              Posts
            </Link>
          </li>
         
        </ul>
      </nav>
    </div>
  )
}
