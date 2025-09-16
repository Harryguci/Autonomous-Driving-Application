"use client";
import Link from "next/link";
import "./admin.css";
import Image from "next/image";
import styles from "./models/models.module.css";
import { MdHome, MdShapeLine } from "react-icons/md";
import { usePathname } from "next/navigation";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  return (
    <div className="px-[1rem] py-[1rem] md:px-[5rem] md:py-[2rem] h-screen flex flex-col gap-[2rem]">
      <header className="flex justify-between items-center">
        <span className="text-xl font-bold">
          <Image src="/vercel.svg" alt="logo" width={40} height={40} />
        </span>
        <nav>
          <ul className="flex list-none m-0 p-0">
            <li
              className={`${
                styles.navbar_btn
              } text-xl py-2 px-4 transition-all duration-300 ${
                pathname === "/admin" ? styles.navbar_btn_active : ""
              }`}
            >
              <Link href="/admin" className="flex items-center gap-2">
                <MdHome className="inline-block" />
                <span>Home</span>
              </Link>
            </li>
            <li
              className={`${
                styles.navbar_btn
              } text-xl py-2 px-4 transition-all duration-300 ${
                pathname === "/admin/models" ? styles.navbar_btn_active : ""
              }`}
            >
              <Link href="/admin/models" className="flex items-center gap-2">
                <MdShapeLine className="inline-block" />
                <span>Models</span>
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <main className="h-full hover:shadow-lg hover:bg-[#272727] rounded-lg transition-all duration-300">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
