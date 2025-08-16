"use client";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

interface ActionColumnProps {
  row: any;
  title: string;
  editEndpoint: string;
  endpoint: string;
}

export default function ActionColumn({
  row,
  title,
  editEndpoint,
  endpoint,
}: ActionColumnProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={`/${editEndpoint}`}>Edit {title}</Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            // ✅ Make sure no random values or window logic here
            fetch(`/${endpoint}`, { method: "DELETE" }).then(() =>
              console.log(`${title} deleted`)
            );
          }}
        >
          Delete {title}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
