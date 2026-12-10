#!/usr/bin/env python3
"""Real documents for a prototype: every attachment named on screen opens as a real PDF or .xlsx.

Import it from a small per-client script (build/gen_docs.py), describe each document with the helpers, then call kit.save().
  - PDFs: reportlab, client logo and accent in the header, "Demo document, fictional data" in the footer; every page is also
    rendered to JPEG so the in-app viewer (templates/app/a-viewer.js) can show it without a PDF plugin.
  - Spreadsheets: openpyxl .xlsx plus the rows, so the viewer shows the sheet as a grid.
  - Writes build/app/a-docs.js:  App.DOCS = { "<name exactly as shown on screen>": {kind, file, pages|rows, title, sub} }.
build.py inlines .pdf/.xlsx/.jpg from build/app/assets, so Download works and nothing needs the network.

Example (build/gen_docs.py):
    import sys; sys.path.insert(0, "<skill>/scripts"); from docs_kit import Kit
    kit = Kit("build/app", logo="build/logo/logo.png", company="Acme Foods, Inc.", address="1 Main St, Springfield", accent="#FCE502")
    P, LI, kv, tbl, box = kit.P, kit.LI, kit.kv, kit.tbl, kit.box
    kit.pdf("Renewal terms.pdf", "doc-renewal.pdf", "Renewal terms", "Ref R-2027 · 8 Dec 2026",
            [P("Supply agreement renewal", "h1"), P("Valid until 15 Jan", "m"), box("<b>Summary.</b> ..."), P("Prices", "h2"),
             tbl([["SKU", "Product", "Price"], ["10482", "Long-cut fries", "$1.218"]], [1, 3.5, 1.3])], sub="PDF · approved by the VP")
    kit.xlsx("Q1 plan.xlsx", "doc-q1.xlsx", "Q1 plan", ["Month", "Extra lb"], [["Jan", 0], ["Feb", 5000]], note="Built by the agent", sub="Excel")
    kit.save()
Rules: the numbers, names and dates in each document match the screen exactly; plain English; the name key matches the chip text.
"""
import glob, json, os, subprocess
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle, Spacer, PageBreak
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

F = "/usr/share/fonts/truetype/liberation/"
pdfmetrics.registerFont(TTFont("S", F + "LiberationSans-Regular.ttf")); pdfmetrics.registerFont(TTFont("SB", F + "LiberationSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("SI", F + "LiberationSans-Italic.ttf"))
pdfmetrics.registerFontFamily("S", normal="S", bold="SB", italic="SI", boldItalic="SB")
INK, MUT, LINE = colors.HexColor("#1F1B16"), colors.HexColor("#6B655C"), colors.HexColor("#DDD8CF")


class Kit:
    def __init__(self, app_dir, logo, company, address, accent="#1F1B16", tint="#F6F4EF"):
        self.app, self.out = app_dir, os.path.join(app_dir, "assets")
        self.logo, self.company, self.address = logo, company, address
        self.ACC, self.TINT = colors.HexColor(accent), colors.HexColor(tint)
        self.docs = {}
        self.st = {
            "h1": ParagraphStyle("h1", fontName="SB", fontSize=19, leading=23, textColor=INK, spaceAfter=4),
            "h2": ParagraphStyle("h2", fontName="SB", fontSize=11.5, leading=15, textColor=INK, spaceBefore=12, spaceAfter=5),
            "p": ParagraphStyle("p", fontName="S", fontSize=9.5, leading=13.5, textColor=INK, spaceAfter=5),
            "m": ParagraphStyle("m", fontName="S", fontSize=8.5, leading=12, textColor=MUT),
            "c": ParagraphStyle("c", fontName="S", fontSize=8.8, leading=11.5, textColor=INK),
            "cb": ParagraphStyle("cb", fontName="SB", fontSize=8.8, leading=11.5, textColor=INK),
            "li": ParagraphStyle("li", fontName="S", fontSize=9.5, leading=13.5, textColor=INK, leftIndent=12, bulletIndent=2, spaceAfter=2)}
        self.W = 6.8 * inch
        self.Spacer, self.PageBreak = Spacer, PageBreak

    # ---- content helpers
    def P(self, t, s="p"): return Paragraph(t, self.st[s])
    def LI(self, items): return [Paragraph(x, self.st["li"], bulletText="•") for x in items]
    def tbl(self, rows, widths_in, head=True, right=(), bold_last=False):
        widths = [w * inch for w in widths_in]
        data = [[self.P(str(x), "cb" if (head and i == 0) or (bold_last and i == len(rows) - 1) else "c") for x in r] for i, r in enumerate(rows)]
        for col in right:
            for r in data: r[col].style = ParagraphStyle("r", parent=r[col].style, alignment=2)
        t = Table(data, colWidths=widths, repeatRows=1 if head else 0)
        s = [("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
             ("LEFTPADDING", (0, 0), (-1, -1), 5), ("RIGHTPADDING", (0, 0), (-1, -1), 5), ("LINEBELOW", (0, 0), (-1, -1), 0.4, LINE)]
        if head: s += [("BACKGROUND", (0, 0), (-1, 0), self.TINT), ("LINEBELOW", (0, 0), (-1, 0), 0.8, INK)]
        if bold_last: s += [("LINEABOVE", (0, -1), (-1, -1), 0.8, INK)]
        t.setStyle(TableStyle(s)); return t
    def kv(self, rows): return self.tbl([[a, b] for a, b in rows], [1.7, 5.1], head=False)
    def box(self, text):
        t = Table([[self.P(text)]], colWidths=[self.W])
        t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), self.TINT), ("LINEBEFORE", (0, 0), (0, -1), 3, self.ACC),
                               ("LEFTPADDING", (0, 0), (-1, -1), 10), ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 4)]))
        return t
    def sign(self, rows):
        data = [[self.P("<b>%s</b><br/>%s" % (a, b), "c"), self.P("<br/><br/>________________________<br/>Signature and date", "m")] for a, b in rows]
        t = Table(data, colWidths=[3.4 * inch, 3.4 * inch]); t.setStyle(TableStyle([("TOPPADDING", (0, 0), (-1, -1), 10)])); return t

    # ---- documents
    def _page(self, title, ref):
        def draw(c, d):
            w, h = letter; c.saveState()
            c.setFillColor(self.ACC); c.rect(0, h - 10, w, 10, fill=1, stroke=0)
            if self.logo and os.path.exists(self.logo):
                c.drawImage(self.logo, 0.6 * inch, h - 0.95 * inch, width=0.95 * inch, height=0.58 * inch, mask="auto", preserveAspectRatio=True)
            c.setFont("SB", 9); c.setFillColor(INK); c.drawRightString(w - 0.6 * inch, h - 0.55 * inch, self.company)
            c.setFont("S", 8); c.setFillColor(MUT); c.drawRightString(w - 0.6 * inch, h - 0.7 * inch, self.address); c.drawRightString(w - 0.6 * inch, h - 0.84 * inch, ref)
            c.setStrokeColor(LINE); c.setLineWidth(0.6); c.line(0.6 * inch, h - 1.08 * inch, w - 0.6 * inch, h - 1.08 * inch); c.line(0.6 * inch, 0.7 * inch, w - 0.6 * inch, 0.7 * inch)
            c.setFont("S", 7.5); c.drawString(0.6 * inch, 0.5 * inch, title + " · Demo document, fictional data"); c.drawRightString(w - 0.6 * inch, 0.5 * inch, "Page %d" % d.page)
            c.restoreState()
        return draw

    def pdf(self, name, fname, title, ref, story, sub="PDF"):
        path = os.path.join(self.out, fname)
        d = BaseDocTemplate(path, pagesize=letter, leftMargin=0.6 * inch, rightMargin=0.6 * inch, topMargin=1.3 * inch, bottomMargin=0.9 * inch, title=title, author=self.company)
        d.addPageTemplates([PageTemplate(frames=[Frame(d.leftMargin, d.bottomMargin, d.width, d.height)], onPage=self._page(title, ref))]); d.build(story)
        for old in glob.glob(path[:-4] + "-p*.jpg"): os.remove(old)
        subprocess.run(["pdftoppm", "-r", "96", "-jpeg", "-jpegopt", "quality=82", path, path[:-4] + "-p"], check=True)
        self.docs[name] = {"kind": "pdf", "file": fname, "pages": sorted(os.path.basename(p) for p in glob.glob(path[:-4] + "-p*.jpg")), "title": title, "sub": sub}

    def xlsx(self, name, fname, sheet, cols, rows, note=None, total=None, sub="Excel"):
        from openpyxl import Workbook
        from openpyxl.styles import Font, PatternFill, Alignment
        wb = Workbook(); ws = wb.active; ws.title = sheet[:31]; ws.append(cols)
        for c in ws[1]: c.font = Font(bold=True); c.fill = PatternFill("solid", fgColor="F1EEE8")
        for r in rows + ([total] if total else []): ws.append(r)
        if total:
            for c in ws[ws.max_row]: c.font = Font(bold=True)
        for row in ws.iter_rows(min_row=2):
            for c in row:
                if isinstance(c.value, (int, float)): c.number_format = "#,##0"; c.alignment = Alignment(horizontal="right")
        for i in range(len(cols)): ws.column_dimensions[chr(65 + i)].width = 22 if i == 0 else 16
        if note: ws.append([]); ws.append([note]); ws[ws.max_row][0].font = Font(italic=True, color="6B655C")
        wb.save(os.path.join(self.out, fname))
        self.docs[name] = {"kind": "xlsx", "file": fname, "sheet": sheet, "cols": cols, "rows": rows + ([total] if total else []), "note": note, "title": name.rsplit(".", 1)[0], "sub": sub}

    def save(self):
        open(os.path.join(self.app, "a-docs.js"), "w").write("/* generated by docs_kit.py: attachments that are real files */\nApp.DOCS = " + json.dumps(self.docs, indent=1) + ";\n")
        print("App.DOCS: %d documents -> %s/a-docs.js. Open every one in the viewer before publishing." % (len(self.docs), self.app))
