---
layout: post
title: "Homelabbing"
description: "When, why and how i decided to explore homelabbing"
---

### Having a homelab is great!

I've always been curious about and interested in the concept of owning a server and self-hosting my own services.

The main problems I had were the cost and my old apartment, where I didn't have an internet box to connect my server to, nor the space required to store it.

However, things changed after an internship as a systems and network administrator. By the time the internship ended, I had moved out, and thanks to the contacts I made during my time as an intern and the money I earned, I was finally able to buy my first server!

My original plan was to install Proxmox and host Tailscale to have constant access to my services, no matter where I was. But before creating my first VM, I decided to experiment a little.

Since I had two SSDs, I learned about RAID and decided to set up a ZFS RAID 1 between my two disks. I also created a subnet with the goal of having all my services on it, so I could easily remember where everything was located while keeping the ability to move the server anywhere without having to worry about a non-static IP or an IP address already being used by another device.

Once everything was set up, I hosted Tailscale, and from that point on, I started trying out a ton of things and realized just how fun and great it was.

Thanks to some external hard drives, I can now freely host all my photos and movies and access them easily through Immich and Jellyfin. I no longer have to rely on external providers for my game servers, and I can deploy random apps that my friends or I have made for specific purposes.

In addition to all the freedom I've gained, it's also a great feeling not to depend so much on external providers for basic services that I use in my everyday life. However, this journey is far from complete. As of today, this website is still hosted on GitHub Pages (that might change if I decide to buy a domain name...), and most of my projects are still on GitHub.

The main downsides I've found are the cost (fortunately, second-hand hardware exists!) and the time it takes. It's very time-consuming, especially since I find it so addictive. I always end up spending a lot of time browsing for the cheapest parts, as well as researching different subjects and learning things I don't understand yet.

Otherwise, if you have any old computers or spare parts lying around, my advice would be to at least give homelabbing a try. It's such a great experience to be the one responsible for most of the things you use in your everyday life and work.
