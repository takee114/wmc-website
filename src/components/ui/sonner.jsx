"use client";
import { useTheme } from "next-themes"
import { Toaster as Sonner } from "sonner"

const Toaster = ({
  ...props
}) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme}
      position="top-center"
      expand={true}
      richColors={true}
      closeButton={true}
      className="toaster group"
      toastOptions={{
        duration: 4000,
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white group-[.toaster]:text-gray-900 group-[.toaster]:border group-[.toaster]:border-gray-200 group-[.toaster]:shadow-2xl group-[.toaster]:rounded-2xl group-[.toaster]:p-4 group-[.toaster]:backdrop-blur-xl",
          description: "group-[.toast]:text-gray-600 group-[.toast]:text-sm",
          actionButton:
            "group-[.toast]:bg-[#0A3161] group-[.toast]:text-white group-[.toast]:rounded-lg group-[.toast]:px-4 group-[.toast]:py-2 group-[.toast]:font-semibold group-[.toast]:hover:bg-[#0A3161]/90 group-[.toast]:transition-colors",
          cancelButton:
            "group-[.toast]:bg-gray-100 group-[.toast]:text-gray-700 group-[.toast]:rounded-lg group-[.toast]:px-4 group-[.toast]:py-2 group-[.toast]:font-semibold group-[.toast]:hover:bg-gray-200 group-[.toast]:transition-colors",
          closeButton:
            "group-[.toast]:bg-white group-[.toast]:border group-[.toast]:border-gray-200 group-[.toast]:text-gray-500 group-[.toast]:hover:text-gray-700 group-[.toast]:hover:bg-gray-50 group-[.toast]:transition-colors",
          success:
            "group-[.toast]:bg-gradient-to-r group-[.toast]:from-green-50 group-[.toast]:to-emerald-50 group-[.toast]:border-green-200 group-[.toast]:text-green-900",
          error:
            "group-[.toast]:bg-gradient-to-r group-[.toast]:from-red-50 group-[.toast]:to-rose-50 group-[.toast]:border-red-200 group-[.toast]:text-red-900",
          info:
            "group-[.toast]:bg-gradient-to-r group-[.toast]:from-blue-50 group-[.toast]:to-cyan-50 group-[.toast]:border-blue-200 group-[.toast]:text-blue-900",
          warning:
            "group-[.toast]:bg-gradient-to-r group-[.toast]:from-yellow-50 group-[.toast]:to-amber-50 group-[.toast]:border-yellow-200 group-[.toast]:text-yellow-900",
        },
      }}
      {...props} />
  );
}

export { Toaster }
