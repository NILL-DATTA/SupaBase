"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/app/supaBase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      console.log(data,"kk")
      if (!data.user) {
        router.push("/");
      } else {
        setUser(data.user);
      }
    };
    fetchUser();
  }, [router]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      {user ? <p>Welcome, {user.email}</p> : <p>Loading user info...</p>}
    </div>
  );
}
