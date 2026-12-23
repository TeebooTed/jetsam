# Get a Solid pod

A [Solid](https://solidproject.org) pod is a personal data store you control. Apps ask permission to read and write to it. Yours can live in either of two places, and Jetsam works with both:

| | Host it yourself | Use a provider |
| --- | --- | --- |
| Who runs the server | You, with the one that comes with Jetsam | Someone else |
| Where your saves are | Files on your own disk | With the provider |
| Backups and updates | Yours to do | Theirs |
| Away from home | Needs https and a way in | Works anywhere |

## Use a provider

1. Open your hub, choose **Your pod**, and press **solidcommunity.net**. For [another provider](https://solidproject.org/get_a_pod), type its address instead.
2. Press **Sign up** and fill in the form.
3. If you land on an account page, press **Create pod**, then **Continue authentication**. An account has no pod until you create one.
4. Press **Authorize**.

Inside Steelmerc, PopBlock and AlleyRunner, use the same button to log in. For a provider without a button, type your WebID, the address it gave you that ends in something like `/profile/card#me`.

## Host it yourself

`docker compose up -d --build` starts a pod server beside the hub, so there's nothing extra to install. It's the [Community Solid Server](https://github.com/CommunitySolidServer/CommunitySolidServer), and it works with any Solid app, not only Jetsam.

### 1. Choose its address first

Every pod's address contains the server's address, and changing it later breaks the pods already made. That includes `POD_PORT`.

- **Trying it out on one computer:** leave it as `http://localhost:3000`. Treat pods made there as throwaway.
- **To keep:** give it a name with https, such as `https://pods.example.com`, before anyone signs up. Browsers allow pod sign-in only over https or on localhost. [Letting other machines in](self-hosting.md#letting-other-machines-in) has the settings and a Caddy example.

### 2. Make your pod

1. Open your hub, choose **Your pod**, and press **Home pod**.
2. Press **Sign up**. Choose a name for your pod, an email and a password. They stay on your server.
3. Press **Make my pod**, then **Authorize**.

You're back on the hub with your pod connected.

Steelmerc, PopBlock and AlleyRunner each have their own pod login, because their servers sign every save. Use the same **Home pod** button on Steelmerc's title screen, or behind the gear in the other two.

Everyone in your home can do the same and get a pod of their own.

### 3. Look after it

- **Back up:** pods are ordinary files. This copies them all to a folder:

  ```bash
  docker compose cp pod:/data ./pod-backup
  ```

  It includes the login accounts, so keep the copy private. Back up the hub's `jetsam-data` as well: without its signing keys, the games reject the saves they signed.
- **Who can join:** anyone who can open the pod server can make an account on it. Keep it on your home network or a VPN unless you want that.

### Already have a pod server?

Offer it on the hub too, in `.env`:

```
JETSAM_PROVIDERS=My pods=https://pods.example.com
```

If it's a standard Community Solid Server, signing up there takes two more presses: **Create pod** on the account page, then **Continue authentication**.

The hub has to be able to reach that address. For more than one server, separate them with commas.

## What moves between hubs

- **Games added from GitHub:** their saves follow your pod to any hub.
- **Steelmerc, PopBlock and AlleyRunner:** the saves are in your pod, but each is signed by the hub it was earned on, and another hub won't accept it yet.
