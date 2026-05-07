import { BarChart, CheckSquare, Flag, Home, LifeBuoy, Search, Settings, SquareStack, User } from "lucide-react";
import { Logo } from "./Logo";
import { NavItem } from "./NavItem";
import { UsedSpaceWidget } from "./UsedSpaceWidget";
import { Profile } from "./profile";
import { InputControl, InputPrefix, InputRoot } from "../input";


export function SideBar() {
    return (
        <aside className="flex flex-col gap-6 border-r border-zinc-200 px-5 py-8 ">
            <Logo />
            <InputRoot>
                <InputPrefix>
                    <Search className="h-5 w-5 text-zinc-500" />
                </InputPrefix>
                <InputControl placeholder="Search" />

            </InputRoot>
            <nav className="space-y-0.5">
                <NavItem title="Home" icon={Home} />
                <NavItem title="Dashboard" icon={BarChart} />
                <NavItem title="Projects" icon={SquareStack} />
                <NavItem title="Tasks" icon={CheckSquare} />
                <NavItem title="Repoting" icon={Flag} />
                <NavItem title="Users" icon={User} />
            </nav>

            <UsedSpaceWidget />

            <div className="h-bg-zinc-200">
                <Profile />
            </div>
        </aside>
    )
}