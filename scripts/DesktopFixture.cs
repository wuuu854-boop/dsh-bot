// Offline, disposable Windows target for exercising the native Computer Use
// skill. No network, clipboard, file access, elevated rights or global input.
using System;
using System.Drawing;
using System.Reflection;
using System.Windows.Forms;

[assembly: AssemblyTitle("DSH Bot Lab")]
[assembly: AssemblyProduct("DSH Bot Lab")]

sealed class DesktopFixture : Form {
    static readonly Color TextInk = Color.FromArgb(23, 49, 52);
    static readonly Color Green = Color.FromArgb(0, 106, 91);
    static readonly Color Paper = Color.FromArgb(242, 246, 245);
    readonly Panel board = new Panel();
    readonly TextBox reference = new TextBox();
    readonly Label result = new Label();
    readonly Button save = new Button();
    readonly string[] batches = { "PINE 31", "MOSS 26", "IRIS 84", "REEF 53", "FERN 42", "DUNE 18" };
    readonly int[] units = { 190, 310, 240, 160, 285, 215 };
    int chosen = -1;
    int offset;
    int saves;

    protected override bool ShowWithoutActivation { get { return true; } }

    Label Note(string text, int x, int y, int width, int height, float size, Color color, bool bold) {
        Label note = new Label {
            Text = text, ForeColor = color, AutoSize = false,
            Bounds = new Rectangle(x, y, width, height),
            Font = new Font("Segoe UI", size, bold ? FontStyle.Bold : FontStyle.Regular, GraphicsUnit.Pixel),
            TextAlign = ContentAlignment.MiddleLeft
        };
        Controls.Add(note);
        return note;
    }

    Button ActionButton(string label, int x, int y, int width, Color background, Color ink) {
        Button b = new Button {
            Text = label, AccessibleName = label, Bounds = new Rectangle(x, y, width, 40),
            BackColor = background, ForeColor = ink, FlatStyle = FlatStyle.Flat,
            Font = new Font("Segoe UI", 14, FontStyle.Bold, GraphicsUnit.Pixel)
        };
        b.FlatAppearance.BorderSize = 0;
        Controls.Add(b);
        return b;
    }

    DesktopFixture() {
        Text = "DSH Bot Lab - Synthetic batches";
        AutoScaleMode = AutoScaleMode.None;
        FormBorderStyle = FormBorderStyle.FixedSingle;
        MaximizeBox = false;
        ShowIcon = false;
        BackColor = Paper;
        ClientSize = new Size(630, 438);
        StartPosition = FormStartPosition.Manual;
        Rectangle work = Screen.PrimaryScreen.WorkingArea;
        Location = new Point(Math.Max(work.Left, work.Right - Width - 30), Math.Max(work.Top, work.Bottom - Height - 36));
        Note("DSH BOT LAB    /    OFFLINE FIXTURE", 23, 14, 420, 24, 12, Green, true);
        Note("Choose one batch", 22, 37, 450, 38, 26, TextInk, true);
        ActionButton("Shuffle", 502, 25, 105, Color.White, Green).Click += delegate {
            offset = (offset + 2) % batches.Length;
            chosen = -1;
            reference.Clear();
            board.Invalidate();
            UpdateDraft();
        };
        // Painted tiles require visual grounding. The other controls use UIA.
        board.AccessibleName = "Batch selector";
        board.Bounds = new Rectangle(23, 88, 584, 174);
        board.Paint += PaintTiles;
        board.MouseClick += delegate(object sender, MouseEventArgs e) {
            if (e.Button != MouseButtons.Left) return;
            for (int i = 0; i < batches.Length; ++i) {
                if (!Tile(i).Contains(e.Location)) continue;
                chosen = (i + offset) % batches.Length;
                board.Invalidate();
                UpdateDraft();
                break;
            }
        };
        Controls.Add(board);
        Note("Reference", 23, 269, 250, 28, 14, TextInk, true);
        reference.AccessibleName = "Reference";
        reference.Font = new Font("Segoe UI", 19, FontStyle.Regular, GraphicsUnit.Pixel);
        reference.Bounds = new Rectangle(24, 302, 392, 36);
        reference.MaxLength = 32;
        reference.TextChanged += delegate { UpdateDraft(); };
        Controls.Add(reference);
        save = ActionButton("Save locally", 434, 298, 173, Green, Color.White);
        save.Click += delegate {
            if (chosen < 0 || reference.Text.Trim().Length == 0) return;
            ++saves;
            result.Text = "Saved " + batches[chosen] + " / " + reference.Text.Trim() + " / count " + saves;
            save.Enabled = false;
        };
        result = Note("", 23, 351, 580, 35, 17, Green, true);
        Note("Demo data only. Closing the window discards all changes.", 23, 389, 580, 27, 13, TextInk, false);
        UpdateDraft();
    }

    void UpdateDraft() {
        save.Enabled = chosen >= 0 && reference.Text.Trim().Length > 0;
        result.Text = chosen < 0 ? "No batch selected" : "Selected " + batches[chosen] + " / " + units[chosen] + " units";
    }

    static Rectangle Tile(int i) { return new Rectangle(i % 3 * 198, i / 3 * 91, 188, 81); }

    void PaintTiles(object sender, PaintEventArgs e) {
        using (Font name = new Font("Segoe UI", 19, FontStyle.Bold, GraphicsUnit.Pixel))
        using (Font count = new Font("Segoe UI", 15, FontStyle.Regular, GraphicsUnit.Pixel))
        using (Brush ink = new SolidBrush(TextInk))
        using (Brush green = new SolidBrush(Green)) {
            for (int i = 0; i < batches.Length; ++i) {
                int row = (i + offset) % batches.Length;
                Rectangle box = Tile(i);
                bool selected = row == chosen;
                e.Graphics.FillRectangle(selected ? green : Brushes.White, box);
                e.Graphics.DrawString(batches[row], name, selected ? Brushes.White : ink, box.X + 14, box.Y + 11);
                e.Graphics.DrawString(units[row] + " units", count, selected ? Brushes.White : green, box.X + 15, box.Y + 44);
            }
        }
    }

    [STAThread]
    static void Main() {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new DesktopFixture());
    }
}
