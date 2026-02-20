import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
const Drop = () => {

    const setOpns = () => {
        alert("hi")
    }
    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="bg-black text-white outline-0" onClick={setOpns}>Choose Brand</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuGroup>
                        <DropdownMenuItem >Nike</DropdownMenuItem>
                        <DropdownMenuItem >Puma</DropdownMenuItem>
                        <DropdownMenuItem>Adidas</DropdownMenuItem>
                        <DropdownMenuItem>Jordan</DropdownMenuItem>
                        <DropdownMenuItem>Reebok</DropdownMenuItem>
                    </DropdownMenuGroup>

                </DropdownMenuContent>
            </DropdownMenu>
        </>
    )
}

export default Drop

