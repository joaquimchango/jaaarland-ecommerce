import {Link } from "react-router-dom";


import { Button } from "@/components/ui/button"
import { NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, NavigationMenuLink, NavigationMenuItem } from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"



export default function Navbar() {

  return(
    <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Menu</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink >
                <Link to="/">Home</Link>
              </NavigationMenuLink>
              <NavigationMenuLink >
                <Link to="/login">Login</Link>
              </NavigationMenuLink>
              <NavigationMenuLink >
                <Link to="/signup">Register</Link>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink >
              <Link to="/category/Candles">Candles</Link>
            </NavigationMenuLink>
           </NavigationMenuItem> 
           <NavigationMenuItem>
            <NavigationMenuLink >
              <Link to="/category/Spices%20Grinders">Spice Grinders</Link>
            </NavigationMenuLink>
           </NavigationMenuItem> 
           <NavigationMenuItem>
            <NavigationMenuLink >
              <Link to="/category/Spice%20Sets">Sets</Link>
            </NavigationMenuLink>
           </NavigationMenuItem> 
        </NavigationMenuList>
      </NavigationMenu>
  )
}