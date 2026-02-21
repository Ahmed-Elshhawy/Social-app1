import {
  Navbar as HeroNav,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
} from "@heroui/react";
import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/authContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { userToken, setUserToken, userData, setUserData } =
    useContext(AuthContext);
  function logOut() {
    localStorage.removeItem("token");
    setUserToken(null);
    setUserData(null);
    navigate("/");
  }
  return (
    <HeroNav>
      <NavbarBrand>
        <NavLink to="/home">
          <p className="font-bold text-inherit">Linked Posts</p>
        </NavLink>
      </NavbarBrand>

      <div className="flex justify-end gap-8">
        {userToken != null ? (
          <NavbarContent as="div" justify="end">
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform"
                  color="secondary"
                  name="Jason Hughes"
                  size="sm"
                  src={userData?.photo}
                  // src=''
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" textValue="Profile" className="p-0">
                  <NavLink className="block w-full px-2 py-2" to="/profile">
                    Profile
                  </NavLink>
                </DropdownItem>
                <DropdownItem
                  className="block w-full px-2 py-2"
                  onClick={logOut}
                  key="logout"
                  textValue="Log Out"
                  color="danger"
                >
                  Log Out ,{userData?.name}
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarContent>
        ) : (
          <NavbarContent className="hidden sm:flex gap-4" justify="center">
            <NavbarItem>
              <NavLink color="foreground" to="/register">
                Register
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink color="foreground" to="/">
                Login
              </NavLink>
            </NavbarItem>
          </NavbarContent>
        )}
      </div>
    </HeroNav>
  );
}
