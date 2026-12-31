"""Builds the DriverStop business emails: logo at the top, Danny at the bottom. python3 gen_emails.py"""
import json, html
BASE = "https://raw.githubusercontent.com/Switchproperties/driverstop-media/main/email"
LOGO, DANNY = f"{BASE}/driverstop_logo_white.png", f"{BASE}/danny_footer.png"
NAVY, CYAN, INK, SOFT = "#0B1F3A", "#29C5F6", "#22364F", "#6B7F93"
IOS = "https://apps.apple.com/gb/app/driverstop/id1202524265"
AND = "https://play.google.com/store/apps/details?hl=en_GB&id=com.driverstop"

EMAILS = [
  dict(key="01", subject="Short of a driver this January?", preview="Post the job on DriverStop and nearby drivers get notified. 30 days free.",
       head="Short of a driver this January?",
       body=["January can swing from dead quiet to slammed in one night. When your driver can't make it, those orders don't wait.",
             "With DriverStop you post a delivery job when you need one, and nearby drivers get notified straight away. No paying a driver to sit around on a quiet night."]),
  dict(key="02", subject="Local drivers for Leeds businesses", preview="DriverStop is relaunching in Leeds under new ownership. 30 days free.",
       head="DriverStop is back in Leeds.",
       body=["DriverStop is under new ownership and we're relaunching right here in Leeds.",
             "The idea is simple. Local businesses post delivery jobs, and local drivers with a car, van, motorbike or moped pick the jobs that suit them. Every new driver is approved by our team first.",
             "Got the app from before? It's worth opening it again. If not, it's a free download."]),
  dict(key="03", subject="Quiet nights shouldn't cost you a driver", preview="Post a job only when orders pick up. 30 days free, then £10.99 a month.",
       head="Only pay for a driver when you need one.",
       body=["Paying a driver to sit and wait on a slow Tuesday adds up fast.",
             "DriverStop works the other way round. When orders pick up, post a delivery job on the app and nearby drivers get notified. When it's quiet, you post nothing."]),
  dict(key="04", subject="How DriverStop works, in three steps", preview="Post the job, nearby drivers get notified, a driver who wants it takes it.",
       head="How it works, in three steps.",
       body=["1. Post a delivery job on the app when you need a driver.<br>2. Nearby drivers get notified straight away.<br>3. A driver who wants the job accepts it and comes to you.",
             "Every new driver is approved by our team before they can take jobs."]),
  dict(key="05", subject="Ready for the weekend rush?", preview="If a driver lets you down, post the job and nearby drivers get notified.",
       head="Ready for the weekend rush?",
       body=["Friday and Saturday nights are when it hurts most. Tickets piling up, phone ringing, and your driver has just cancelled.",
             "Keep DriverStop on your phone for nights like that. Post the job and nearby drivers get notified straight away, so you've got another option before the food goes cold."]),
  dict(key="06", subject="Any questions about DriverStop?", preview="Reply to this email and someone from our team will help you get set up.",
       head="Got a question? Just reply.",
       body=["We've sent you a few emails this month, so we'll keep this one short.",
             "If you've thought about trying DriverStop but something's holding you back, reply and tell us. A real person on our team reads every email and will help you get set up.",
             "If now isn't the right time, no problem. You can unsubscribe below."]),
]
OFFER = "Try it free for 30 days, then it's £10.99 a month. Cancel any time."
CTA = "To get started, download the app, or just reply to this email and we'll help you get set up."

def p(s, extra=""):
    return f'<p style="margin:0 0 16px 0;{extra}">{s}</p>'

def build(e):
    body = "".join(p(s) for s in e["body"])
    return f"""<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{html.escape(e['subject'])}</title></head>
<body style="margin:0;padding:0;background-color:#EEF6FA;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">{html.escape(e['preview'])}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#EEF6FA;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#FFFFFF;border-radius:12px;">
<tr><td align="center" style="background-color:{NAVY};padding:28px 32px 24px 32px;border-radius:12px 12px 0 0;">
<img src="{LOGO}" width="200" height="99" alt="DriverStop" style="display:block;width:200px;height:auto;border:0;outline:none;text-decoration:none;color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:26px;font-weight:bold;">
</td></tr>
<tr><td style="padding:32px 32px 8px 32px;font-family:Arial,Helvetica,sans-serif;font-size:26px;line-height:32px;font-weight:bold;color:{NAVY};">{e['head']}</td></tr>
<tr><td style="padding:8px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:26px;color:{INK};">
<p style="margin:0 0 16px 0;">Hi there,</p>
{body}{p(OFFER, f"font-weight:bold;color:{NAVY};")}{p(CTA, "margin-bottom:24px;")}
</td></tr>
<tr><td style="padding:0 32px 12px 32px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="background-color:{CYAN};border-radius:30px;"><a href="{IOS}" style="display:inline-block;padding:14px 24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:{NAVY};text-decoration:none;">App Store</a></td>
<td style="width:12px;"></td>
<td style="background-color:{CYAN};border-radius:30px;"><a href="{AND}" style="display:inline-block;padding:14px 24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:{NAVY};text-decoration:none;">Google Play</a></td>
</tr></table>
</td></tr>
<tr><td style="padding:16px 32px 28px 32px;font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:26px;color:{INK};">Thanks,<br>The DriverStop team</td></tr>
<tr><td style="padding:0 24px 24px 24px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#E6F7FE;border-radius:12px;">
<tr>
<td width="120" valign="bottom" style="width:120px;padding:16px 0 0 20px;"><img src="{DANNY}" width="100" height="220" alt="Danny, the DriverStop mascot" style="display:block;width:100px;height:auto;border:0;outline:none;text-decoration:none;"></td>
<td valign="middle" style="padding:20px 24px 20px 12px;font-family:Arial,Helvetica,sans-serif;">
<p style="margin:0 0 6px 0;font-size:19px;line-height:25px;font-weight:bold;color:{NAVY};">Got a question?</p>
<p style="margin:0;font-size:15px;line-height:22px;color:{INK};">Just hit reply. Our team reads every email and will help you get set up.</p>
</td></tr></table>
</td></tr>
<tr><td style="padding:18px 32px 26px 32px;border-top:1px solid #DCE8EF;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;color:{SOFT};text-align:center;">DriverStop UK, <a href="mailto:info@driverstop.co.uk" style="color:{SOFT};">info@driverstop.co.uk</a><br>You're getting this because your business signed up to DriverStop.<br><a href="{{{{ unsubscribe }}}}" style="text-decoration:none;"><span style="color:{SOFT};text-decoration:underline;">Unsubscribe</span></a></td></tr>
</table>
</td></tr></table>
</body></html>"""

meta = []
for e in EMAILS:
    h = build(e); open(f"business_{e['key']}.html", "w").write(h)
    words = len(" ".join([*e["body"], OFFER, CTA]).replace("<br>", " ").split())
    meta.append(dict(key=e["key"], subject=e["subject"], preview=e["preview"], subject_len=len(e["subject"]), preview_len=len(e["preview"]), words=words))
json.dump(meta, open("emails.json", "w"), indent=1)
for m in meta: print(m)
