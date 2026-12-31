---
title: Publish your page
description: Put your page online in your own account at Vercel, and update it later.
---

# Publish your page

Put your page online, so that anyone with the address can open it. It goes to your own account at [Vercel](https://vercel.com), a company that keeps websites online.

**You need** Ori Fusion 0.1.1-beta.7.3.3 or later, and an account at Vercel. You can make one on the way.

:::note
Vercel's free plan is for personal websites only. A business needs one of its paid plans.
:::

## 1. Connect Vercel

You do this once. After that, Ori Fusion can publish all your pages.

1. In Ori Fusion, choose **File > Publish...**
2. Next to **Vercel**, choose **Connect**.
3. Choose **Open Vercel**. Sign in there, or make an account.
4. Create a token. This is the key that lets Ori Fusion publish for you:
   - Give it a name, such as "Ori Fusion".
   - For **Scope**, choose your team, then **All Projects**. Vercel also calls it a team when it is only you. Do not choose **Full Account**.
   - Choose when it ends, then choose **Create**.
5. Copy the token. Vercel shows it only once.
6. Go back to Ori Fusion, and choose **Use the copied key**.

<img
  src={require('./publish-connect-vercel.png').default}
  alt="The Publish window, with the three steps to connect Vercel and the buttons Open Vercel and Use the copied key"
  width="520"
  height="436"
  style={{maxWidth: '100%', height: 'auto', borderRadius: '0.5rem'}}
/>

The window now says which account your page goes to.

:::warning
The token is like a password. Do not paste it in a chat, also not with your AI agent. Ori Fusion keeps it encrypted on your computer.
:::

## 2. Publish

1. Choose **File > Publish...**, then **Publish**.
2. If the page is not saved yet, give it a name. The name also becomes its address: "Tea Cake" gets `tea-cake.vercel.app`, or a similar one when that is taken.
3. Ori Fusion asks whether you are sure. Choose **Publish**.

When the page is online, you see its address. Choose **Open the page** to look at it, or **Copy the address** to send it to someone.

Your comments, your drawings on the page and your **sources** folder are not published.

## 3. Change it later

What you change in Ori Fusion is not online until you publish again. Choose **File > Publish...**, then **Update**. The address stays the same.

To see what is online now, choose **File > View online page**.

## Let your agent do it

With a [connected AI agent](../connect-an-agent.md), and after step 1, you can also ask:

```text
In Ori Fusion, check this page, then publish it.
```

Ori Fusion still asks you first. Nothing goes online before you agree.

## Take it offline

Delete the project of the page at Vercel. Your page in Ori Fusion stays as it is, and you can publish it again.

## If it does not work

| What you see | What to do |
| --- | --- |
| The key is not for a whole team, or is for several teams | Create a new token. For **Scope**, choose your team, then **All Projects** |
| Vercel does not accept this key | It may have ended. Create and copy a new one. Then choose **File > Secrets and keys...**, **Edit** next to the old one, and **Replace with the copied key** |
| Visitors have to sign in at Vercel | At Vercel, open the project of the page. Turn off **Vercel Authentication** in **Settings > Deployment Protection** |
| The website is too large | It can have 100 MB. Use a shorter or smaller video, or a smaller 3D model |
| The form has no destination | The page can go online, but nobody gets what visitors send with the form |

Something else? [Tell us](https://oristud.io/contact).
