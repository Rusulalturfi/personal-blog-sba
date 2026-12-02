# My Personal Blog

I made a simple blog to practice using JavaScript and the DOM. I can write a post, change it later, or delete it.

## Features

- Add a post with a title, a name, and a message.
- Edit or delete an existing post.
- Show a message under each required field that is empty.
- Keep posts and edits saved after refreshing the page.
- Show a message when there are no posts.

## How to Run

Open `index.html` in a browser. I used Live Server in VS Code to test it.

## What I Learned

At first, my blog could only add and delete posts. The hardest part for me was figuring out how to use the same form to add a post and edit one. I used the post’s ID to keep track of which post I was changing. To test it, I opened my “My Coding Journey” post, fixed the first sentence, and checked that the changed text showed up in the same post.

I also clicked Publish Post with the form empty to check that each field showed an error message. When I deleted my last post, the page showed a message saying there were no posts left.

## Known Limitations

Posts are saved with `localStorage`, so I can see them again in the same browser. They won’t show up on another device.