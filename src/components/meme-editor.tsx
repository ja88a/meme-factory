import { useDropzone } from "react-dropzone";
import { MemePicture, MemePictureProps } from "./meme-picture";
import { AspectRatio, Box, Button, Flex, Icon, Text } from "@chakra-ui/react";
import { ImageIcon, PencilIcon } from "@phosphor-icons/react";

export type MemeEditorProps = {
  onDrop: (file: File) => void;
  memePicture?: MemePictureProps;
};

function renderNoPicture() {
  return (
    <Flex
      flexDir="column"
      width="full"
      height="full"
      alignItems="center"
      justifyContent="center"
    >
      <Icon as={ImageIcon} color="black" boxSize={16} />
      <Text>Select a picture</Text>
      <Text color="gray.400" fontSize="sm">
        or drop it in this area
      </Text>
    </Flex>
  );
}

function renderMemePicture(memePicture: MemePictureProps, open: () => void) {
  return (
    <Box width="full" height="full" position="relative" css={{
      "&:hover .change-picture-button": {
        display: "inline-block",
      },
      "& .change-picture-button": {
        display: "none",
      },
    }}>
      <MemePicture {...memePicture} />
      <Button
        className="change-picture-button"
        colorScheme="cyan"
        color="white"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        position="absolute"
        onClick={open}
      >
        <Icon as={PencilIcon} boxSize={4} mr={2} />
        Change picture
      </Button>
    </Box>
  );
}

export const MemeEditor: React.FC<MemeEditorProps> = ({
  onDrop,
  memePicture,
}) => {
  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop: (files: File[]) => {
      if (files.length === 0) {
        return;
      }
      onDrop(files[0]);
    },
    noClick: memePicture !== undefined,
    accept: { "image/png": [".png"], "image/jpg": [".jpg"] },
  });

  return (
    <AspectRatio ratio={16 / 9}>
      <Box
        {...getRootProps()}
        width="full"
        position="relative"
        border={!memePicture ? "1px dashed" : undefined}
        borderColor="gray.300"
        borderRadius={9}
        px={1}
      >
        <input {...getInputProps()} />
        {memePicture ? renderMemePicture(memePicture, open) : renderNoPicture()}
      </Box>
    </AspectRatio>
  );
};
