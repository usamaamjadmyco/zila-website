import nodemailer, { type Transporter } from "nodemailer";
import { formatPrice } from "./utils";
import { customizationEntries, type Customization } from "./types";

/**
 * Transactional email via Gmail SMTP (App Password). Set SMTP_USER and
 * SMTP_PASS; when unset, callers should skip sending (isMailConfigured).
 */

export function isMailConfigured(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

const INK = "#37302b";
const GOLD = "#8a7a52";
const SOFT = "#7a6f66";
const LINE = "#e3cdbf";

function shell(content: string): string {
  return `<div style="background:#f7f1ea;padding:32px 16px;font-family:Georgia,'Times New Roman',serif;color:${INK}">
  <div style="max-width:560px;margin:0 auto;background:#fdfaf6;border:1px solid ${LINE};padding:36px">
    <p style="text-align:center;letter-spacing:0.3em;font-size:22px;margin:0">ZILA</p>
    <p style="text-align:center;color:${GOLD};font-size:14px;margin:4px 0 28px">&#1586;&#1604;&#1729;</p>
    ${content}
    <p style="margin:32px 0 0;text-align:center;font-size:11px;color:${SOFT}">ZILA &mdash; elegance, tailored for her</p>
  </div>
</div>`;
}

export async function sendPasswordResetEmail(to: string, resetUrl: string): Promise<void> {
  await getTransporter().sendMail({
    from: `"ZILA" <${process.env.SMTP_USER}>`,
    to,
    subject: "Reset your ZILA admin password",
    html: shell(`
      <p style="font-size:15px;line-height:1.6">A password reset was requested for the ZILA admin panel. Click the button below to choose a new password. This link expires in 30 minutes.</p>
      <p style="text-align:center;margin:28px 0">
        <a href="${resetUrl}" style="background:${INK};color:#f7f1ea;text-decoration:none;padding:14px 32px;font-size:12px;letter-spacing:0.2em;text-transform:uppercase">Reset Password</a>
      </p>
      <p style="font-size:12px;color:${SOFT};line-height:1.6">If the button doesn't work, copy this link into your browser:<br><a href="${resetUrl}" style="color:${GOLD};word-break:break-all">${resetUrl}</a></p>
      <p style="font-size:12px;color:${SOFT}">If you didn't request this, you can safely ignore this email.</p>
    `),
  });
}

export interface OrderEmailItem {
  name: string;
  price: number;
  quantity: number;
  size?: string;
  customization?: Customization | null;
}

export interface OrderEmailPayload {
  orderNumber: string;
  customer: { name: string; phone: string; email: string; address: string; city: string };
  items: OrderEmailItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  note: string;
}

function orderItemsHtml(order: OrderEmailPayload): string {
  const rows = order.items
    .map((item) => {
      const measurements = customizationEntries(item.customization);
      const customLines =
        measurements.length > 0 || item.customization?.instructions
          ? `<div style="margin-top:6px;font-size:12px;color:${GOLD}">&#9986; Made to Measure${
              measurements.length > 0
                ? ` &mdash; ${measurements.map((m) => `${m.label}: ${m.value}`).join(" &middot; ")}`
                : ""
            }${
              item.customization?.instructions
                ? `<br><span style="color:${SOFT}">Instructions: ${item.customization.instructions}</span>`
                : ""
            }</div>`
          : "";
      return `<tr>
        <td style="padding:10px 0;border-bottom:1px solid ${LINE};font-size:14px">
          ${item.name}${item.size ? ` <span style="color:${SOFT};font-size:12px">(Size ${item.size})</span>` : ""}
          <span style="color:${SOFT};font-size:12px">&times; ${item.quantity}</span>
          ${customLines}
        </td>
        <td style="padding:10px 0;border-bottom:1px solid ${LINE};font-size:14px;text-align:right;vertical-align:top">${formatPrice(item.price * item.quantity)}</td>
      </tr>`;
    })
    .join("");

  return `<table style="width:100%;border-collapse:collapse">${rows}
    <tr><td style="padding:10px 0 2px;font-size:13px;color:${SOFT}">Subtotal</td><td style="padding:10px 0 2px;font-size:13px;text-align:right">${formatPrice(order.subtotal)}</td></tr>
    <tr><td style="padding:2px 0;font-size:13px;color:${SOFT}">Shipping</td><td style="padding:2px 0;font-size:13px;text-align:right">${order.shippingFee === 0 ? "Free" : formatPrice(order.shippingFee)}</td></tr>
    <tr><td style="padding:8px 0;font-size:15px;font-weight:bold">Total (Cash on Delivery)</td><td style="padding:8px 0;font-size:15px;font-weight:bold;text-align:right">${formatPrice(order.total)}</td></tr>
  </table>`;
}

export async function sendOrderConfirmationEmail(order: OrderEmailPayload): Promise<void> {
  const firstName = order.customer.name.split(" ")[0];
  await getTransporter().sendMail({
    from: `"ZILA" <${process.env.SMTP_USER}>`,
    to: order.customer.email,
    subject: `Your ZILA order ${order.orderNumber} is confirmed`,
    html: shell(`
      <p style="font-size:15px;line-height:1.6">Thank you, ${firstName} &mdash; your order <strong>${order.orderNumber}</strong> has been placed. Our team will call you at ${order.customer.phone} to confirm before we begin preparing it.</p>
      ${orderItemsHtml(order)}
      <p style="font-size:13px;color:${SOFT};margin-top:20px">Delivering to: ${order.customer.address}, ${order.customer.city}</p>
      <p style="font-size:13px;color:${SOFT}">Please keep ${formatPrice(order.total)} ready in cash on delivery.</p>
    `),
  });
}

export async function sendNewOrderNotification(order: OrderEmailPayload): Promise<void> {
  await getTransporter().sendMail({
    from: `"ZILA Store" <${process.env.SMTP_USER}>`,
    to: process.env.SMTP_USER,
    subject: `New order ${order.orderNumber} — ${formatPrice(order.total)} (COD)`,
    html: shell(`
      <p style="font-size:15px;line-height:1.6"><strong>New order received.</strong></p>
      <p style="font-size:13px;line-height:1.7;color:${SOFT}">
        Customer: <span style="color:${INK}">${order.customer.name}</span><br>
        Phone: <span style="color:${INK}">${order.customer.phone}</span><br>
        ${order.customer.email ? `Email: <span style="color:${INK}">${order.customer.email}</span><br>` : ""}
        Address: <span style="color:${INK}">${order.customer.address}, ${order.customer.city}</span>
        ${order.note ? `<br>Note: <span style="color:${INK}">${order.note}</span>` : ""}
      </p>
      ${orderItemsHtml(order)}
    `),
  });
}
