---
title: Write notes
nextjs:
  metadata:
    title: Write notes
    description: How to write notes in Inkdrop
---

Notes are the central piece in the Inkdrop universe. You can perform all CRUD operations (create, read, update, and delete) with them, duplicate, and export notes in various formats.
Inkdrop supports both standard Markdown syntax and the
[GitHub Flavored Markdown (GFM)](/writing/basic-writing-and-formatting-syntax) with inline formatting.{% .lead %}

## Create notes

To create a note, click {% icon name="pencil-write" /%} in the upper-right corner of the note list, or press {% kbd s="Command+N" /%} / {% kbd s="Ctrl+N" /%}. Inkdrop creates a new, empty, untitled note and opens it for editing.

Name the note, so it'll be easier to look for later.

### Start from a template

![The Create a new note picker](/images/write-notes_template-picker.png)

With the note still empty, press {% kbd s="Command+T" /%} / {% kbd s="Ctrl+T" /%} — or click **Choose a template** in the editor's placeholder text — to open the **Choose a template** picker and start from a [template](/reference/note-templates) instead: a ready-made note for a common task, such as a daily report, implementation plan, or a bug-fix write-up.

1. Type in the search field to filter the list, or use the {% kbd s="Up" /%} / {% kbd s="Down" /%} arrow keys to browse. The pane on the right previews the selected template.
2. Press {% kbd s="Enter" /%}, or click a template, to apply it.

Recently used templates appear at the top of the list for quick access. See [Note templates](/reference/note-templates) for the full list of built-in templates, how to create your own, and how to start a note directly from a template when the editor has none open.

## Delete notes

To delete a note, right-click the note and select the **Move to trash** option. Alternatively, you can select a note with a left-click and use the {% kbd s="Command+Del" /%} / {% kbd s="Delete" /%} shortcut.

Inkdrop also lets you delete multiple notes at once. To do this:

1. Holding the {% kbd s="Command" /%} / {% kbd s="Ctrl" /%} key, select the notes you want to delete.  
   Inkdrop shows the number of selected notes in the rightmost area.
2. On the right screen, click **{% icon name="bin-1" /%} Move to Trash**.

### Restore deleted notes

Inkdrop lets you restore the deleted notes.

To restore notes:

1. In the sidebar, click **{% icon name="bin-1" /%} Trash**.
2. Select the notes you want to restore and click **{% icon name="book-close-2" /%} Move to Notebook** in the rightmost area.  
   ![Restore multiple notes in Inkdrop](/images/writing-note-select-multiple.png)
3. In the **Move to Notebook** dialog, select a notebook where you want to restore the notes.  
   The notes are restored to the selected notebook.

### Delete notes permanently

{% callout title="Warning" type="warning" %}
If you delete your notes permanently, there's no way to restore them.
{% /callout %}

To delete notes permanently:

1. In the sidebar, click **{% icon name="bin-1" /%} Trash**.
2. Select the notes you want to delete permanently and click **{% icon name="bin-1" /%} Delete Permanently** in the rightmost area.  
   The notes are deleted forever.

## Copy notes

Inkdrop lets you make a complete copy of notes. The copy has title, content, and tags of its original note.

To duplicate notes:

- Right-click the note to copy and select **Duplicate**.  
  Alternatively, select the note and use the {% kbd s="Command+D" /%} shortcut.

The copy is created in the current notebook.

## Tag notes

Tags are keywords that you can add to notes, so they're easier to group and find. For example, you can add the `react` tag to all notes related to the technology. Tags help you organize and browse your notes a lot easier.

{% callout title="Note" %}
You can use emojis to name tags. For example, if you learn a new language, you can tag the language-related notes with the corresponding country flag 🇮🇹
{% /callout %}

To tag a note:

1. Open the note you want to tag.
2. Under the note's title, enter the tag name in the **Add Tags** field.  
   Inkdrop suggests already existing tags as you enter.
3. Press {% kbd s="Enter" /%} to add the tag to the note.

![Tag image in Inkdrop](/images/add_tag.png)

If it's a new tag, Inkdrop automatically adds it to the **{% icon name="tags-double" / %} Tags** list. You can find the list in the sidebar.

## Link to another note

To insert a link to a note, type `[[` in the editor. A note picker opens: type to search notes by title, then select a note to insert a link to it. The picker previews the content of the selected note.

![The note picker for inserting a note link](/images/write-notes_note-link-picker.png)

You can also right-click a note in the note list and select **Copy Note Link**, then paste the link into your note.

The link looks like this: `[Note title](inkdrop://note/xxxxxxxx)`.

### Link to a line or a section

A note link can point to a place inside a note, so you can hand a reader or an AI agent the exact lines you mean:

| Link                            | Points to        |
| ------------------------------- | ---------------- |
| `inkdrop://note/<ID>#L5`        | A line           |
| `inkdrop://note/<ID>#L5-L8`     | A range of lines |
| `inkdrop://note/<ID>#<heading>` | A section        |

Opening such a link selects the lines and scrolls to them, in the editor, the preview and the side-by-side view.
If the heading no longer exists, the note opens where you left it.

To copy one:

- In the editor, right-click a line number and select **Copy Note Link to Line** or **Copy Note Link to Section**.
- In the preview, right-click a heading and select **Copy Note Link to Section**.

![Copy Note Link to Section](/images/write-notes_copy-note-link-to-section.png)

To link to a range of lines, select them first: click a line number to select that line, then Shift-click or drag to extend the selection.

In the preview, a note link with an anchor shows it after the note title, such as "Title (L34)", "Title (L34-L40)" or "Title (#setup)".

Links within the same note, such as `[Setup](#setup)` or `[Line 5](#L5)`, jump to that place in every view mode.

## Live preview

Inkdrop lets you preview notes to see what they eventually look like.

To preview a note:

- Open a note and use {% kbd s="Command+P" /%} / {% kbd s="Ctrl+P" /%}.  
   The note and its preview are displayed side-by-side.  
  ![SideBySide](/images/writing-note_sidebyside.png)

There're 2 more ways to toggle preview. In the lower right corner of the editor:

- Click {% icon name="view-1" / %} to switch between the note and its preview.
- Click {% icon name="layout-two-columns" / %} to toggle note and its preview side-by-side.

![Toggle buttons](/images/writing-note_toggle_buttons.png)

{% callout title="Notice" type="warning" %}
Note that the icons are hidden by default. Hover the mouse cursor over the editor and icons will appear in the lower right corner of the editor.
{% /callout %}

## Distraction Free Mode

'Distraction Free Mode' lets you focus on the writing process by hiding the sidebar and note list.

To toggle the 'Distraction Free Mode':

- Use {% kbd s="Command+Shift+D" /%} / {% kbd s="Ctrl+Shift+D" /%}.

You can even hide the toolbar with controls for quick formatting. For this, take the following steps:

1. Open **Preferences** by clicking the {% icon name="cog" /%} icon in the upper right corner of the sidebar.  
   You can also use {% kbd s="Command+," /%} / {% kbd s="Ctrl+," /%}.
2. Go to **Editing** and clear the **Toolbar** checkbox.  
   The toolbar is hidden.
