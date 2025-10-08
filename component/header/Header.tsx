"use client";

import React, { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { supabase } from "@/app/supaBase";
import Link from "next/link";

export default function Header() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check session on mount + listen for auth state changes
  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session);
    };

    checkSession();

    // Listen for login/logout events
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setIsLoggedIn(!!session);
      }
    );

    // Cleanup listener on unmount
    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    router.push("/");
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "#667eea" }}>
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
   
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          <Link href="/" style={{ textDecoration: "none", color: "white" }}>
            MyBrand
          </Link>
        </Typography>


        {isLoggedIn && (
          <Button
            color="secondary"
            variant="contained"
            onClick={handleLogout}
            sx={{
              backgroundColor: "#fff",
              color: "#667eea",
              "&:hover": { backgroundColor: "#e0e0ff" },
            }}
          >
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
