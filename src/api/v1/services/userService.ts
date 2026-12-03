import prisma from "../../../../prisma/client";

export const getUsers = async () => {
  return await prisma.user.findMany();
};

export const getUserById = async (id: string) => {
  return await prisma.user.findUnique({
    where: {
      id: id,
    },
  });
};

type UpsertUserParams = {
  id: string;
  email: string;
  username: string;
  imageUrl: string;
};

export const upsertUser = async ({ id, email, imageUrl, username }: UpsertUserParams) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      id: id,
    },
  });

  if (!existingUser) {
    await prisma.user.create({
      data: {
        id,
        username,
        imageUrl,
        email,
      },
    });
  } else {
    await prisma.user.update({
      where: {
        id,
      },
      data: {
        username,
        imageUrl,
        email,
      },
    });
  }
};

export const deleteUser = async (id: string) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      id,
    },
  });

  if (existingUser != null) {
    await prisma.user.delete({
      where: {
        id,
      },
    });
  }
};
