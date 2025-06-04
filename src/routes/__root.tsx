import {
  Flex,
  Heading,
  Button,
  Icon,
} from "@chakra-ui/react";
import { StackDivider } from "@chakra-ui/layout";
import {
  createRootRouteWithContext,
  Link,
  Outlet,
} from "@tanstack/react-router";
import {
  AuthenticationState,
  useAuthentication,
} from "../contexts/authentication";
import { PlusIcon } from "@phosphor-icons/react";
import { HStack } from "@chakra-ui/layout";

type RouterContext = {
  authState: AuthenticationState;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => {
    const { state } = useAuthentication();
    return (
      <Flex width="full" height="full" direction="column">
        {/* Header */}
        <Flex
          bgColor="cyan.600"
          p={2}
          justifyContent="space-between"
          boxShadow="md"
        >
          {/* Title */}
          <Heading size="lg" color="white">
            MemeFactory
          </Heading>
          {state.isAuthenticated && (
            <HStack
              direction="row"
              alignItems="center"
              divider={<StackDivider border="white" />}
            >
              <Link to="/create">
                <Button size="sm">
                  <Icon as={PlusIcon} mr={2} />
                  Create a meme
                </Button>
              </Link>
            </HStack> )}
        </Flex>
        <Flex flexGrow={1} height={0}>
          <Outlet />
        </Flex>
      </Flex>
    );
  },
});
