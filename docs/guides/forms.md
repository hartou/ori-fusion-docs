---
title: Make a form
description: Ask visitors questions, and get their answers through a form service.
---

# Make a form

**You need** Ori Fusion 0.1.1-beta.7.3.3 or later, and an account at a form service. The page shows the form, and the service passes the answers on to you, for example by email.

:::warning
Without a form service, the form looks finished, but nobody gets what visitors send.
:::

## 1. Add the form

In the group **Form**, choose one of these:

- **Contact form** asks for a name, an email address and a message.
- **Survey** has questions to choose from.
- **Form** is for your own questions.

## 2. Add your questions

1. Click the form.
2. Choose what you want to add: **Short text**, **Long text**, **Email**, **Phone**, **Dropdown**, **Options** or **Checkboxes**.
3. Double-click "Your question" above it, and write your own.

In **Settings** at the right:

- **Choices** has one answer on each line, for a dropdown, options or checkboxes.
- **Example** shows in an empty field.
- **Required** means that visitors cannot send the form without an answer.
- **Kind** turns the question into another kind.

![A form with a dropdown, and the settings of the dropdown at the right: Kind, Choices, Shown first and Required](../../images/forms.png)

If you clicked only the field or its label, **Kind and other settings...** brings you to the settings of the whole question.

## 3. Say where the answers go

1. Make a form at your form service. It gives you an address that starts with `https://`.
2. In Ori Fusion, click a field of the form on the page. Then click **Form** in **Layers** at the left.
3. In **Settings**, paste the address in **Send to**.

The service has to accept answers from a normal web page. Most say so with the words "HTML form".

## 4. Try it

[Publish the page](./publish.md), fill in the form yourself, and look whether the answer arrives. Do this before you share the page.

If Ori Fusion says that the form has no destination, step 3 is not done yet. Visitors then read "This form is not connected yet".
