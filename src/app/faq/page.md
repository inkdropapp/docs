---
title: Frequently asked questions
nextjs:
  metadata:
    title: Frequently asked questions
    description: Common questions and solutions for frequently encountered issues, offering quick help and insights
---

![FAQ #cover](/images/faq.svg)

## Why not just keep Markdown files in my repo?

You can, and for a single project it works.
It gets hard once agents write a lot: plans, research and decision records pile up as loose files, with no way to tell which ones are in progress, done or abandoned.

Inkdrop gives that context a **home**.
Agents read and write your notes through the [MCP server](/reference/mcp-server).
Plans render with diagrams, math and highlighted code, which makes them quick to review.

A note also carries what is hard to keep in a plain file: a status that agents update as they work, and an unread mark when an agent has changed it.
You can see at a glance where every task stands and what to review next, and these sync across your devices along with the text.

Everything syncs end-to-end encrypted to your phone, so you can read a plan and answer your agent's questions away from your desk.
See [Note-driven agentic coding](/start-guide/note-driven-agentic-coding) for how it fits together.

Your notes also outlive any one repository: the lessons from one project are there for the next.

## What platforms does Inkdrop run on?

Inkdrop is available for macOS 12.0 or later, Windows 10 or later, and Ubuntu Linux 22.04 or later.
Mobile app is also available for iOS 17.5+ and Android 14.0+. See [Inkdrop for mobile](/mobile).

## Can I sync my data with DropBox, GoogleDrive, etc?

No. Inkdrop provides the database for your notes instead, so there is nothing to choose or set up: log in on each device, and your notes are there.

With a file syncing service, the hard parts are left to you: trying one option after another, setting it up on every device, and sorting out conflicted copies.
Inkdrop takes that work off your hands.
It merges the edits you make to a note on different devices, and keeps a backup copy only when both changed the same lines.

If you would rather run the database yourself, you can sync with any server compatible with CouchDB.
The [documentation](/reference/note-synchronization#how-to-set-up-your-own-sync-server) shows how to set one up.

## I don’t trust anyone with my note. Can I run Inkdrop server myself?

Yes!
See the [documentation](/reference/note-synchronization#how-to-set-up-your-own-sync-server) for full instructions on setting up the sync server on your local machine.
Or you can simply use it in offline by setting from preferences.

## Why don't you support WYSIWYG or rich text editor?

No. Because Inkdrop is for people who like writing Markdown in plain text.
That allows the app to provide special features like [vim](https://my.inkdrop.app/plugins/vim) keybindings.
Providing both will end up becoming bad UX.

## Why don't you target non-programmers? You will attract more customers.

No. Inkdrop should be simple and clean.
It will never be feature-fat like a Swiss army knife.

## How can I delete my account?

You can delete your account from [here](https://my.inkdrop.app/account/delete).
You data including personal information will be deleted immediately and permanently.

If you wish to delete your account but you forgot your password, you can delete it by receiving a link via email from [here](https://my.inkdrop.app/forgot-password).

## Can I deactivate my account without deleting data?

No.
Since Inkdrop is not a VC-backed startup, we don't have a budget for keeping your data without your payments.

## I forgot my password. How to reset my password?

Inkdrop cannot reset your password for security reason.
Please read [how to recover your password](/reference/recover-password).

### If you think you remember your password

If you believe you know your password, but it isn’t accepted, try these steps:

- Make sure you’re typing lowercase and uppercase letters correctly. If Caps Lock is turned on, the password field shows a Caps Lock symbol ⇪.
- Try older passwords. If you’re able to log in to Inkdrop with your old password, you can then change your password.
- Type your password in another app, like a text editor, so you can see that you’ve entered it correctly. Then copy and paste it into Inkdrop.
- If you use multiple languages, make sure you’re using the correct keyboard layout when you enter your password.
- Make sure you’re typing correct email address.

## I don't remember my password but can I delete my account?

Yes, you can delete your account by receiving a link via email from [here](https://my.inkdrop.app/forgot-password).

## Do you offer student/teacher discounts?

No.

## Any chance to get a lifetime license?

No. Because lifetime pricing is not sustainable.
We know there are similar apps with lifetime pricing out there, but it doesn't work for long-running business.
The sustainability is crucial especially for note-taking apps because you will store a lot of notes in them day by day.

## Where are my local data and config files?

Please check out [this page about the user data directory](/reference/user-data-directory).

## `Setup.exe` gets quarantined as a virus threat by Windows Defender

It is false positive.
Our `Setup.exe` is generated with [Squirrel](https://github.com/Squirrel/Squirrel.Windows) and apps built with it sometimes get quarantined as a virus threat which is false positive.
You’ll either have to add a policy exclusion for the `Setup.exe` runs from or whitelist the process itself.
[Lean more about this issue on our forum](https://forum.inkdrop.app/t/download-failed-setup-exe-contained-a-virus-and-was-deleted/961).

## Desktop app won't launch because it fails to load database

If you are getting an error saying `Failed to load database`, please make sure that other Inkdrop instance is not running.
If you still get the error, your local data might be corrupt or missing.
Please try moving [your local data](#where-are-my-local-data-and-config-files-) to other place and launch it again.

## Is it possible to attach files to a note?

No. Inkdrop only supports attaching images.
Please upload files to a cloud storage service and paste the URLs of them to the note.

## Billing

### Is there a free plan?

No, and that is a deliberate choice.
Inkdrop is built and supported by a single independent developer.
A free plan would bring far more support work than one person can handle, and everyone would get less help.
Without one, there is time to support each customer properly.

Inkdrop also takes no VC money: subscriptions are the only thing funding it.
That's what keeps its development sustainable, and keeps it from suddenly disappearing.

### How do I cancel my plan?

You can cancel your subscription by deleting your account through [the Account page](https://my.inkdrop.app/account/delete).
Please keep in mind that all created notes and uploaded images will be deleted forever.
Since Inkdrop is not like a big company, we don't have a budget for keeping your data without your payments.

If you purchased a subscription in the iOS app, please check out [the Apple documentation here](https://support.apple.com/en-us/HT202039).

### What happens if I change my plan before my next billing date?

If you switch from a monthly plan to a yearly plan, the billing date becomes the date of the switch. By default, Inkdrop prorates subscription costs. Please read the [Stripe's documentation](https://stripe.com/docs/subscriptions/upgrading-downgrading) for more detail.

### What payment methods are available?

We can accept credit and debit card payment with Visa, MasterCard, and American Express via [Stripe](https://stripe.com/).

### Can I pay with PayPal, WebMoney, Alipay, WeChat Pay, or other payment methods?

No. Since Inkdrop is a small business by a single developer, it is too hard to support various payment methods.

### Is it secure to send my card information?

We use [Stripe.com](https://stripe.com/) for online payments. Stripe has been audited by a PCI-certified auditor and is certified to [PCI Service Provider Level 1](http://www.visa.com/splisting/searchGrsp.do?companyNameCriteria=stripe). This is the most stringent level of certification available in the payments industry. We never send and store your credit/debit card information to Inkdrop server.

Learn more: [Security at Stripe](https://stripe.com/docs/security/stripe)

### What happens if the free trial expired without adding my payment information?

Your account will be deactivated. See [What happens if my account has been deactivated?](#what-happens-if-my-account-has-been-deactivated)

### What happens if the payment failed?

The payment fails if you have canceled your card, the card may have expired, or the payment might be declined by the bank for some other reason. Then we will send you an email notification. Inkdrop will retry failed payments up to three times:

- 1st failed attempt: Retry 3 days after the previous attempt
- 2nd failed attempt: Retry 5 days after the previous attempt
- 3rd failed attempt: Retry 7 days after the previous attempt
- Then finally: Cancel your subscription and deactivate your account

### What happens if my account has been deactivated?

Your data is kept stored on the Inkdrop server.
You can't access your notes while deactivated.
You can re-activate your account anytime.
We may permanently delete accounts that stay deactivated for more than 6 months, along with their data. Since Inkdrop is not like a big company, we don't have a budget for keeping your data without your payments.
