---
title: Show a 3D model
description: Show a 3D model that visitors turn on the page, and place in their room with a phone.
---

# Show a 3D model, and place it in a room

Visitors turn the model on your page. With a phone, they can also see it in their own room.

<img
  src={require('./3d-model-in-a-room.jpg').default}
  alt="A 3D astronaut standing on a book, next to a vase of red flowers, seen through a phone"
  width="900"
  height="975"
  style={{width: '100%', maxWidth: '26rem', height: 'auto', borderRadius: '0.5rem'}}
/>

**You need** Ori Fusion 0.1.1-beta.7.3.3 or later, a [connected AI agent](../connect-an-agent.md), and an account at Vercel to put the page online.

## 1. Get a model

Use a 3D model as one GLB file. Up to 5 MB loads well on a phone, and 25 MB is the most.

To try it, download this sample: [Astronaut.glb](https://modelviewer.dev/shared-assets/models/Astronaut.glb) (2.7 MB). It is "Astronaut" by Poly, under CC BY.

## 2. Add it to your page

1. In Ori Fusion, choose **File > New**.
2. At the top, choose **Extras**, then **File**, and choose the model.

It appears in **Files** at the left.

## 3. Ask your agent

Start a new chat with your assistant, and paste this. For a model of your own, change the name of the file.

```text
In Ori Fusion, show the 3D model Astronaut.glb on this page. Read the model-viewer recipe first. Visitors must be able to turn it, and place it in their room with a phone, so turn on ar. Put a short heading above it, then save the page as "3D test".
```

## 4. Look at it

Choose **Preview**, and turn the model with your mouse.

The button for the room does not show on a computer.

## 5. Put it online

Choose **File > Publish...** and [publish the page](./publish.md). Placing the model in a room only works on a page that is online.

## 6. Place it in your room

1. On your phone, open the address of the page in **Safari** or **Chrome**. Do not open it inside another app, such as a chat.
2. Tap the button on the model.
3. Point the camera at the floor or a table, and move the phone slowly until the model appears.

Tried on an iPhone, in Safari and in Chrome. We have not tried it on Android yet.

## If it does not work

| What you see | What to do |
| --- | --- |
| The model does not appear in the editor | That is normal: the editor shows a picture or an empty place. Choose **Preview** |
| No button on the phone | Not every phone can do this. If yours can, ask your agent whether `ar` is on the model. Visitors can still turn it on the page |
| The page is slow to load | Make the pictures in the model smaller, so that the file is 5 MB or less |

Something else? [Tell us](https://oristud.io/contact), with the name of your phone.
