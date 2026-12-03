import { Controller, Post, Req, Res, UseBefore, HttpCode } from "routing-controllers";
import express, { Request, Response } from "express";
import { Webhook } from "svix";
import * as UserService from "../services/userService";

@Controller("/webhooks")
export class ClerkWebhookController {
  @Post("/clerk")
  async handle(@Req() req: any, @Res() res: Response) {
    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET!);

    let evt: any;
    try {
      wh.verify(req.body, {
        "svix-id": req.header("svix-id")!,
        "svix-timestamp": req.header("svix-timestamp")!,
        "svix-signature": req.header("svix-signature")!,
      });
      evt = JSON.parse(req.body.toString("utf8"));
    } catch (err) {
      console.error("Clerk webhook rejected:", err);
      return res.status(400).send("Invalid webhook");
    }

    switch (evt.type) {
      case "user.created":
      case "user.updated": {
        const u = evt.data;

        const email = u.email_addresses.find((e: any) => e.id === u.primary_email_address_id)?.email_address;

        await UserService.upsertUser({
          id: u.id,
          email,
          username: u.username,
          imageUrl: u.image_url,
        });
        break;
      }
      case "user.deleted":
        await UserService.deleteUser(evt.data.id);
        break;
    }

    return res.status(200).send("ok");
  }
}
