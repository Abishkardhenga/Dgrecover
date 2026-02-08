"use client"

import Image from "next/image";
import { GlobeLock } from "lucide-react"
import { Button } from "@/components/ui/button"

import Link from "next/link"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Landingpage from "@/components/landingpage/Landingpage";

export default function Home() {
  return (
   <Landingpage/>
  )
}
