const post = {
    title: 'My post',
    likes: 5
  };
  
  const postString = JSON.stringify(post);
  console.log(postString);
  
  const parsedPost = JSON.parse(postString);
  console.log(parsedPost.title);