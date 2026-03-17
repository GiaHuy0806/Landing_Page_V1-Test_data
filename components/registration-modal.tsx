'use client'

import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { RegistrationForm } from "./registration-form"

interface RegistrationModalProps {
  children: React.ReactNode
}

export function RegistrationModal({ children }: RegistrationModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden rounded-[2.5rem] border-0 bg-transparent shadow-none">
        <DialogHeader className="hidden">
            <DialogTitle>Đăng ký tư vấn</DialogTitle>
        </DialogHeader>
        <div className="relative">
             <RegistrationForm isModal={true} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
