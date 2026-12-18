
const city = "Jakarta";
const street = "Jl Kebon Jeruk";

export const getUsers = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Gagal mengambil data pengguna");
    }

    const users = await response.json();

    return users.map((user) => ({
      name: user.name,
      email: user.email,
      city,
      street,
    }));
  } catch (error) {
    console.error(
      "[Services] Gagal mengambil data:",
      error.message
    );
    throw error;
  }
};

export const getPosts = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
      throw new Error("Gagal mengambil data post");
    }

    const posts = await response.json();

    return posts.map((post) => ({
      id: post.id,
      title: post.title,
      body: post.body,
    }));
  } catch (error) {
    console.error(
      "[Services] Gagal mengambil data post:",
      error.message
    );
    throw error;
  }
};
