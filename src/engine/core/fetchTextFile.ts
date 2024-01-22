const fetchTextFile = async (uri: string): Promise<string | undefined> => {
  if (!window.fetch) {
    console.error("Sea-Engine: fetch not supported!");
    return;
  }

  const res = await fetch(uri);

  if (!res.ok) {
    throw new Error("Sea-Engine: Text file couldn't be fetched!");
  }

  return res.text();
};

export default fetchTextFile;
