function sendPlacementEmails() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    const [name, email, status] = data[i];
    if (status === 'Pending') {
      const htmlBody = buildHtmlEmail(name);
      const pdfFile = DriveApp.getFileById("1J8pGc88C-KDkPwCExDPSc2Y1oS1rflPQ");

      MailApp.sendEmail({
  to: email,
  subject: "Campus Placement Invitation | Keshav Mahavidyalaya, DU",
  htmlBody: htmlBody,
  body: PLAINT_TEXT_EMAIL,
  attachments: [pdfFile.getAs(MimeType.PDF)],
  name: "Placement Cell KMV"
});

Utilities.sleep(10000);

      sheet.getRange(i + 1, 3).setValue('Sent');
      Logger.log(`📨 Mail request fetched, sent to: ${email}`);
    }
  }
}

const PLAINT_TEXT_EMAIL = `
Hi there,

This message is sent from The Placement Cell of Keshav Mahavidyalaya.

Please find our Placement Brochure attached.

Have a good day!
`;

function buildHtmlEmail(name) {
  return `
  <html>
    <head>
      <style>
        @import url("https://fonts.googleapis.com/css2?family=Karla&display=swap");
        .container { width: 50%; margin: auto; font-family: 'Karla', sans-serif; }
        .fluid { width: 100%; }
        .content { display: flex; }
        .left-content { width: 25%; }
        .right-content { width: 75%; }
        .h5 { font-size: 0.9vw; font-weight: 500; font-family: Karla, sans-serif; text-align: justify; margin-left: 5px; }
        @media (max-width: 576px) {
          .container { width: 100%; }
          .h5 { font-size: 2.2vw; margin-left: 8px; }
        }
      </style>
    </head>
    <body>
      <link href="https://fonts.googleapis.com/css2?family=Karla&display=swap" rel="stylesheet" type="text/css"/>
      <div class='container'>
        <div class="header">
          <img class='fluid' src="https://drive.google.com/uc?export=view&id=1W94gBEei2V3mwuZWd_htkjxlyfgnOp5k" alt="Header">
        </div>
        <div class='content'>
          <div class='left-content'>
            <img class='fluid' src="https://drive.google.com/uc?export=view&id=1XD8btf_fs0kGZ1HAgwtSyFNXR-YU6wVj" alt="Left Content">
          </div>
          <div class="right-content">
            <p class="h5">
  Dear ${name?.trim() ? name : 'Hiring Manager'},<br><br>
              Greetings from <b>Start@KMV, The Placement Cell Of Keshav Mahavidyalaya, University of Delhi.</b><br><br>
              Keshav Mahavidyalaya stands out as a leading off-campus college under the University of Delhi,
              consistently producing top achievers. Our alumni's success with esteemed companies like <b>KPMG,
              D.E.Shaw, WTW, BCG, TresVista, Infosys, EY, Oxane, PwC</b> and many more speaks volumes about
              our students' caliber.<br><br>
              To continue this legacy of excellence, we are excited to <b>cordially invite your esteemed
              organization to participate in our campus recruitment for the Batch of 2025-26</b> and be
              a part of our endeavour of making untapped talent shine. We are open to On-campus, Off-campus,
              and Virtual drives as well.<br><br>
              PFA: Placement Brochure<br><br>
              For further information, kindly contact:<br>
              Pranjal Agarwal: +91 9654457330 <br>
              Tanya Jain: +91 9711249558 <br><br>
              Warm Regards,<br>
              Start@KMV<br>
              The Placement Cell<br>
              Keshav Mahavidyalaya<br>
              University of Delhi<br>
            </p>
            <img class='fluid' src="https://drive.google.com/uc?export=view&id=1uxmtaofhIpftLXwPIYV2oL-jTjHnnQ2D" alt="Past Recruiters">
          </div>
        </div>
      </div>
    </body>
  </html>
  `;
}

/*
function buildImageEmail() {
  const imageUrl = "https://drive.google.com/uc?export=view&id=YOUR_IMAGE_FILE_ID"; // Replace this with your full-image file ID
  const brochureLink = "https://drive.google.com/file/d/1A2wHKMR725UIzEiCrjEoJS1ZgIiLTZNh/view?usp=sharing";

  return `
    <html>
      <body style="margin: 0; padding: 0; background-color: #ffffff;">
        <table width="100%" cellspacing="0" cellpadding="0" style="max-width: 800px; margin: auto;">
          <tr>
            <td style="text-align: center;">
              <img src="${imageUrl}" alt="KMV Placement Invitation" style="width: 100%; max-width: 800px; display: block;" />
            </td>
          </tr>
          <tr>
            <td style="text-align: center; padding: 15px; font-size: 14px; font-family: Arial, sans-serif;">
              📎 <b><a href="${brochureLink}" target="_blank">Click here to view/download the brochure (PDF)</a></b>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}
*/

/*
<style>
@import url("https://fonts.googleapis.com/css2?family=Karla&display=swap");
.container {
  width: 50%;
}
.fluid {
  width: 100%;
}
.content {
  display: flex;
}
.left-content {
  width:25%
}

.right-content {
  width: 75%
}
.h5 {
  font-size: 0.9vw;
  font-weight: 500;
  font-family: karla;
  text-align: justify ;
  margin-left: 5px;
}

@media (max-width: 576px) {
  .container {
    width: 100%;
  }
  .h5 {
    font-size: 2.2vw;
    font-weight: 500;
    font-family: karla;
    text-align: justify;
    margin-left: 8px;
  }
}

</style>
"""

bodytagsfinal = """<body>
        <link href="https://fonts.googleapis.com/css2?family=Karla&display=swap" rel="stylesheet" type="text/css"/> 
        <div class='container'>
        <div class="header">
            <img class='fluid' src="https://i.im.ge/2025/01/22/HQJCey.Mailing-Content-Header-1-20240715-144331-0000.png">
        </div>
        <div class='content'>
            <div class='left-content'>
                <img class='fluid' src="https://i.im.ge/2025/01/22/HQJy0a.Left-Content-1-1.png" alt="Left Content">
            </div>
            <div class="right-content">
                <p class= "h5">Dear Manager,<br>

                    Greetings from <b>Start@KMV, The Placement and Internship Cell Of Keshav Mahavidyalaya, University of
                    Delhi.</b><br><br>

                    Keshav Mahavidyalaya stands out as a leading off-campus college under the University of Delhi, 
                    consistently producing top achievers. Our alumni's success with esteemed companies like <b>KPMG, 
                    D.E.Shaw, WTW, BCG, TresVista, Infosys, EY, Oxane, PwC</b> and many more speaks volumes about 
                    our students' caliber.<br><br>

                    To continue this legacy of excellence, we are excited to <b>cordially invite your esteemed 
                    organization to participate in our campus recruitment for the Batch of 2024-25</b> and be 
                    a part of our endeavour of making untapped talent shine. We are open to On-campus, Off-campus, 
                    and Virtual drives as well.<br><br>

                    PFA: Placement Brochure<br><br>

                    For further information, kindly contact -<br>
                    Hardik: +91 9311335439 <br>
                    Hrithik: +91 9810482771 <br><br>

                    Warm Regards,<br>
                    Start@KMV<br>
                    The Placement and Internship Cell<br>
                    Keshav Mahavidyalaya<br>
                    University of Delhi<br>
                </p>
                <img class='fluid' src="https://i.im.ge/2025/01/22/HQJWrX.Past-recruiters-mailing-content-1-1.png" alt="Past Recruiters">
            </div>
        </div>
    </div>

    </body>
"""
PLAINT_TEXT_EMAIL = """
    Hi there,

    This message is sent from The Placement cell of Keshav Mahavidyalaya.

    Have a good day!
"""
*/

  /*
# -*- coding: utf-8 -*-
import pyfiglet.fonts
import smtplib
import ssl
import mimetypes
import numpy as np
import pandas as pd
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.image import MIMEImage
from tkinter import *
import tkinter as tk
import six
import os.path
import tkinter.scrolledtext as scrolledtext
from pyfiglet import figlet_format
from email import policy
from email.mime.application import MIMEApplication
from tkinter import filedialog

try:
    from termcolor import colored
except ImportError:
    colored = None

styletagsfinal = """

<style>
@import url("https://fonts.googleapis.com/css2?family=Karla&display=swap");
.container {
  width: 50%;
}
.fluid {
  width: 100%;
}
.content {
  display: flex;
}
.left-content {
  width:25%
}

.right-content {
  width: 75%
}
.h5 {
  font-size: 0.9vw;
  font-weight: 500;
  font-family: karla;
  text-align: justify ;
  margin-left: 5px;
}

@media (max-width: 576px) {
  .container {
    width: 100%;
  }
  .h5 {
    font-size: 2.2vw;
    font-weight: 500;
    font-family: karla;
    text-align: justify;
    margin-left: 8px;
  }
}

</style>
"""

bodytagsfinal = """<body>
        <link href="https://fonts.googleapis.com/css2?family=Karla&display=swap" rel="stylesheet" type="text/css"/> 
        <div class='container'>
        <div class="header">
            <img class='fluid' src="https://i.im.ge/2025/01/22/HQJCey.Mailing-Content-Header-1-20240715-144331-0000.png">
        </div>
        <div class='content'>
            <div class='left-content'>
                <img class='fluid' src="https://i.im.ge/2025/01/22/HQJy0a.Left-Content-1-1.png" alt="Left Content">
            </div>
            <div class="right-content">
                <p class= "h5">Dear Manager,<br>

                    Greetings from <b>Start@KMV, The Placement and Internship Cell Of Keshav Mahavidyalaya, University of
                    Delhi.</b><br><br>

                    Keshav Mahavidyalaya stands out as a leading off-campus college under the University of Delhi, 
                    consistently producing top achievers. Our alumni's success with esteemed companies like <b>KPMG, 
                    D.E.Shaw, WTW, BCG, TresVista, Infosys, EY, Oxane, PwC</b> and many more speaks volumes about 
                    our students' caliber.<br><br>

                    To continue this legacy of excellence, we are excited to <b>cordially invite your esteemed 
                    organization to participate in our campus recruitment for the Batch of 2024-25</b> and be 
                    a part of our endeavour of making untapped talent shine. We are open to On-campus, Off-campus, 
                    and Virtual drives as well.<br><br>

                    PFA: Placement Brochure<br><br>

                    For further information, kindly contact -<br>
                    Hardik: +91 9311335439 <br>
                    Hrithik: +91 9810482771 <br><br>

                    Warm Regards,<br>
                    Start@KMV<br>
                    The Placement and Internship Cell<br>
                    Keshav Mahavidyalaya<br>
                    University of Delhi<br>
                </p>
                <img class='fluid' src="https://i.im.ge/2025/01/22/HQJWrX.Past-recruiters-mailing-content-1-1.png" alt="Past Recruiters">
            </div>
        </div>
    </div>

    </body>
"""
PLAINT_TEXT_EMAIL = """
    Hi there,

    This message is sent from The Placement cell of Keshav Mahavidyalaya.

    Have a good day!
"""


def emails_to_be_sent(snum, enum, mailaddr, sheetlink, subject):
    try:
        database = pd.read_csv(sheetlink)
        lb.insert(tk.END, "Database Loaded successfully \n\n")
        try:
            snum = int(snum)
            enum = int(enum)
            database = database.iloc[snum - 1:enum, ::]
            database[database.columns[0]] = database[database.columns[0]].fillna(
                "Hiring Manager")
            database[database.columns[1]] = database[database.columns[1]].apply(
                lambda x: x.strip() if not x.isascii() else x)
            database.dropna(inplace=True)
            details = dict(
                zip(database[database.columns[1]], database[database.columns[0]]))
            to_emails = database[database.columns[1]].values
            login_details = {'smtp_server': 'smtp.gmail.com', 'smtp_protocol': 'tls',
                             'example_no': '3', 'from_email': mailaddr, 'to_email': to_emails, 'subject': subject}

        except Exception as e:
            print(e)
            lb.insert(tk.END, "starting and ending numbers are not correct \n\n ")
    except:
        lb.insert(tk.END, "Please enter valid URL \n\n")
    return login_details, details


def get_html_message(from_email, to_email, subject, detailinfo, style, body):
    msg = MIMEMultipart('alternative')
    msg['Subject'] = subject
    msg['From'] = str(from_email)
    msg['To'] = str(to_email)
    # Plain-text version of content
    plain_text = """
    """
    # html version of content
    html_content = """\
    <!DOCTYPE html>
        <html lang="en">
            <head>
                styletags
                <meta charset="UTF-8">
                <!-- <link rel="stylesheet" href="css/bootstrap.css"> -->
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Document</title>
            </head>
            bodytags
        </html>
        
    """
    html_content = html_content.replace("styletags", style, 1)
    html_content = html_content.replace("bodytags", body, 1)
    html_content = html_content.replace("Manager", detailinfo[to_email])
    text_part = MIMEText(plain_text, 'plain')
    html_part = MIMEText(html_content, 'html')
    msg.add_header('Content-Type', 'text/html')
    msg.attach(text_part)
    msg.attach(html_part)
    return msg


def get_attachment_message(from_email, to_email, subject, detailinfo, style, body, filename):
    msg = get_html_message(from_email, to_email, subject,
                           detailinfo, style, body)
    # Define MIMEImage part
    # Remember to change the file path
    file_path = filename
    ctype, encoding = mimetypes.guess_type(file_path)
    maintype, subtype = ctype.split('/', 1)
    pdf = MIMEApplication(open(file_path, 'rb').read())
    pdf.add_header('Content-Disposition', 'attachment', filename=os.path.splitext(
        filename)[0].split("/")[-1] + os.path.splitext(filename)[1])
    msg.attach(pdf)
    return msg


def send_email(email_info, detailinfo, style, body, filename, server):
    example_no = email_info.get('example_no', '')
    from_email = email_info.get('from_email', '')
    to_email = email_info.get('to_email', '')
    subject = email_info.get('subject', '')

    try:

        if filename == '':
            for x in to_email:
                msg = get_html_message(
                    from_email, x, subject, detailinfo, style, body)
                server.send_message(msg)

                lb.insert(tk.END, "Your email was sent to " +
                          x + " Successfully \n\n")
        else:
            for x in to_email:
                msg = get_attachment_message(
                    from_email, x, subject, detailinfo, style, body, filename)
                server.send_message(msg)
                lb.insert(tk.END, "Your email was sent to " +
                          x + " Successfully \n\n")
    except Exception as e:
        lb.insert(tk.END, "Exception: " + e)
    finally:
        server.quit()


def main(start, end, mailaddr, passwd, sheetlink, subject, style, body, filename, server):
    """
    Simple CLI for sending emails with Python
    """
    loginreturn = emails_to_be_sent(start, end, mailaddr, sheetlink, subject)
    email_info, detailinfo = loginreturn
    send_email(email_info, detailinfo, style, body, filename, server)


# main()
if __name__ == "__main__":
    filename = ""
    server = None
    # pass
    startNumber = 0
    endingNumber = 0

    def login(*args):
        global server
        smtp_server = 'smtp.gmail.com'
        protocol = 'tls'
        username = txtfldem.get()
        password = txtfldpass.get()

        context = ssl.create_default_context()

        try:
            if protocol == 'ssl':
                port = 465
                server = smtplib.SMTP_SSL(smtp_server, port, context=context)

                server.login(username, password)
            elif protocol == 'tls':
                port = 587
                server = smtplib.SMTP(smtp_server, port)
                server.starttls(context=context)
                server.login(username, password)
                lb.insert(
                    tk.END, "Your have logged in with your account successfully " + username + "\n\n")
        except Exception as e:
            lb.insert(
                tk.END, "Could not connect to SMTP server with exception: %s  \n\n" % e)

    def buttonClick(*args):
        startNumber = txtfldstarting.get()
        endingNumber = txtfldending.get()
        txtem = txtfldem.get()
        txtpass = txtfldpass.get()
        sheetlink = txtfldshtlink.get()
        subject = txtfldSubject.get()
        style = Tstyle.get('1.0', 'end-1c')
        body = Tbody.get('1.0', 'end-1c')
        # lb.insert(END, style,body)
        main(startNumber, endingNumber, txtem, txtpass,
             sheetlink, subject, style, body, filename, server)

    def uploadFile(*args):
        global filename
        filename = filedialog.askopenfilename()
        lb.insert(tk.END, "selected file is " + filename + "\n\n")

    window = Tk()
    window.title("Placement Invitation")
    """This is for email and password and login button"""
    labelemail = Label(window, text="Enter the email here",
                       fg='black', font=("karla", 14))
    labelemail.pack()
    labelemail.place(x=60, y=50)

    txtfldem = Entry(window, text="This is email",
                     bg='white', fg='black', bd=5)
    txtfldem.pack()
    txtfldem.place(x=90, y=100)

    lblpass = Label(window, text="Enter the Password",
                    fg='black', font=("karla", 14))
    lblpass.pack()
    lblpass.place(x=60, y=150)

    txtfldpass = Entry(window, text="This is Password",
                       bg='white', fg='black', bd=5)
    txtfldpass.pack()
    txtfldpass.place(x=90, y=200)

    loginButton = tk.Button(window, text="Login", fg='black')
    loginButton.pack()
    loginButton.place(x=130, y=250)

    loginButton.bind('<Button-1>', login)

    # This is for the sheet link and sheet number
    labelsheetlink = Label(
        window, text="Enter the sheet link here", fg='black', font=("karla", 14))
    labelsheetlink.pack()
    labelsheetlink.place(x=350, y=50)

    txtfldshtlink = Entry(window, text="This is sheetlink",
                          bg='white', fg='black', bd=5)
    txtfldshtlink.pack()
    txtfldshtlink.place(x=400, y=100)

    labelSubject = Label(window, text="Enter the Subject here",
                         fg='black', font=("karla", 14))
    labelSubject.pack()
    labelSubject.place(x=350, y=150)

    txtfldSubject = Entry(window, text="This is Subject",
                          bg='white', fg='black', bd=5)
    txtfldSubject.pack()
    txtfldSubject.place(x=400, y=200)
    # this is for the starting and ending numbers
    labelstarting = Label(
        window, text="Enter the Starting Number", fg='black', font=("karla", 14))
    labelstarting.pack()
    labelstarting.place(x=690, y=50)
    txtfldstarting = Entry(
        window, text="This is Starting Number", bg='white', fg='black', bd=5)
    txtfldstarting.pack()
    txtfldstarting.place(x=750, y=100)

    lblending = Label(window, text="Enter the Ending Number",
                      fg='black', font=("karla", 14))
    lblending.pack()
    lblending.place(x=690, y=150)
    txtfldending = Entry(window, text="This is Ending Number",
                         bg='white', fg='black', bd=5)
    txtfldending.pack()
    txtfldending.place(x=750, y=200)

    btn = Button(window, text="Send Mails", fg='black')
    btn.pack()
    btn.place(x=475, y=500)

    btn.bind('<Button-1>', buttonClick)

    lb = scrolledtext.ScrolledText(window, width=40, height=10, undo=True)
    lb['font'] = ('consolas', '12')
    lb.pack()
    lb.place(x=325, y=300)

    labelstyle = Label(
        window, text="Enter the complete style tag here", fg='black', font=("karla", 14))
    labelstyle.pack()
    labelstyle.place(x=75, y=500)
    Tstyle = tk.Text(window, height=10, width=50)
    Tstyle.pack()
    Tstyle.place(x=50, y=550)
    Tstyle.insert(tk.END, styletagsfinal)

    labelbody = Label(window, text="Enter the complete body here",
                      fg='black', font=("karla", 14))
    labelbody.pack()
    labelbody.place(x=600, y=500)
    Tbody = tk.Text(window, height=10, width=50)
    Tbody.pack()
    Tbody.place(x=550, y=550)
    Tbody.insert(tk.END, bodytagsfinal)

    # packing the widget to unpack it
    Tstyle.pack()
    Tbody.pack()
    labelstyle.pack()
    labelbody.pack()
    # This will remove the widget
    Tstyle.pack_forget()
    Tbody.pack_forget()
    labelstyle.pack_forget()
    labelbody.pack_forget()

    def hide_label():
        Tstyle.pack()
        Tbody.pack()
        labelstyle.pack()
        labelbody.pack()
        # This will remove the widget
        Tstyle.pack_forget()
        Tbody.pack_forget()
        labelstyle.pack_forget()
        labelbody.pack_forget()

    # Method to make Label(widget) visible
    def recover_label():
        # This will recover the widget
        Tstyle.pack()
        Tbody.pack()
        labelstyle.pack()
        labelbody.pack()
        labelstyle.place(x=75, y=550)
        Tstyle.place(x=50, y=600)
        labelbody.place(x=600, y=550)
        Tbody.place(x=550, y=600)

    # hide_label() function hide the label temporarily
    B2 = Button(window, text="Hide", fg="red", command=hide_label)
    B2.pack()
    B2.place(x=850, y=300)

    # recover_label() function recover the label
    B1 = Button(window, text="Show", fg="green", command=recover_label)
    B1.pack()
    B1.place(x=850, y=350)

    uploadbutton = tk.Button(window, text="Select File")
    uploadbutton.place(x=120, y=300)
    uploadbutton.bind('<Button-1>', uploadFile)

    window.geometry("1000x800")
    window.mainloop()

*/
