import { Avatar } from "@chakra-ui/avatar";
import { Menu, MenuButton, MenuList } from "@chakra-ui/menu";
import { Flex, Icon, MenuItem, Text } from "@chakra-ui/react";
import { CaretDownIcon, CaretUpIcon, SignOutIcon } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { getUserById } from "../api";
import { useAuthentication } from "../contexts/authentication";

export const UserDropdown: React.FC = () => {
  const { state, signout } = useAuthentication();
  const { data: user, isLoading } = useQuery({
    queryKey: ["user", state.isAuthenticated ? state.userId : "anon"],
    queryFn: () => {
      if (state.isAuthenticated) {
        return getUserById(state.token, state.userId);
      }
      return null;
    },
    enabled: state.isAuthenticated,
  });

  if (!state.isAuthenticated || isLoading) {
    return null;
  }

  return (
    <Menu>
      {({ isOpen }: { isOpen: boolean }) => (
        <>
          <MenuButton>
            <Flex direction="row" alignItems="center">
              <Avatar
                size="xs"
                mr={2}
                name={user?.username}
                src={user?.pictureUrl}
                border="1px solid white"
              />
              <Text color="white">{user?.username}</Text>
              <Icon
                color="white"
                ml={2}
                as={isOpen ? CaretUpIcon : CaretDownIcon}
                mt={1}
              />
            </Flex>
          </MenuButton>
          <MenuList>
            <MenuItem value="signout" onClick={signout}>
              <Icon as={SignOutIcon} mr={2} />
              Sign Out
            </MenuItem>
          </MenuList>
        </>
      )}
    </Menu>
  );
};
