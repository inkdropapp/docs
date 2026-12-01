---
title: Organize notebooks
coverImage: '/images/organize-notebooks_cover.png'
nextjs:
  metadata:
    title: Organize notebooks
    description: How to organize notebooks in Inkdrop
    openGraph:
      images: ['https://docs.inkdrop.app/images/organize-notebooks_cover.png']
---

One of the ways to think about notebooks is like separate projects. Every notebook covers a specific topic and can be divided into sub-notebooks. Every (sub)notebook has a list of notes, and every note can have [tags](/reference/write-notes#tag-notes) and [statuses](/reference/note-statuses). When the number of notebooks or their content grows, notebooks management can become a nightmare.
Inkdrop lets you gracefully organize the notebooks, declutter your workspace, and display the information that belongs to a specific notebook.{% .lead %}

## Use your sidebar

![sidebar](/images/organize-notebooks_sidebar.png)

The sidebar is the leftmost section of the app.
it displays a tree view of notebooks.
Each notebook item has a number badge on the right side that indicates the number of notes in the notebook.
If a notebook has sub-notebook(s), it has a triangle icon on the left side that you can click to expand or collapse the notebook.

## Add a notebook

To create a new notebook, click the {% icon name="add-circle" /%} icon next to the **Notebooks** title:

![Add notebook](/images/organize-notebooks_add.png)

To create a sub notebook:

1. Right-click the notebook, which will be the parent, and select **New Sub Notebook..**.
2. Provide a title for the nested notebook.
3. Click **Create**.  
   The newly created notebook will appear inside the parent one.

To create a new note, you can either click the {% icon name="pencil-write" /%} icon on the right top of the note list or use the {% kbd %}Command+N{% /kbd %} / {% kbd %}Ctrl+N{% /kbd %} shortcut.

## Start a notebook from a template

The **New Notebook** dialog has a **Start from** list.
Select **Empty notebook**, or a starter template that creates a notebook with sub-notebooks, a few tags and placeholder notes to fill in.

![New Notebook dialog with starter templates](/images/organize-notebooks_starter-templates.png)

| Starter template        | What it creates                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Knowledge base**      | Learning, Research, Troubleshooting, Tools and Architecture                                                  |
| **Product development** | Features, Bugs, Performance, Experiments, Refactoring, Testing, Chores, Release Notes and Decisions          |
| **Side projects**       | One notebook per project, plus a place for ideas                                                             |
| **Website**             | A plan for a website to build with your AI agent, with an outline, a design note and a spec for each page    |
| **Daily Journal**       | A short daily report                                                                                         |
| **Reading**             | Book summaries and web articles                                                                              |
| **Publishing**          | Blog posts and videos, from idea to published                                                                |

{% video src="https://site-cdn.inkdrop.app/release-notes/v6.4.0-starter_templates.mp4" /%}

If you open the dialog on a notebook, the template is created inside it.

The placeholder notes come from the built-in [note templates](/reference/note-templates#built-in-templates).

## Configure the default notebook

When creating a new note in the **All Notes** section, it will be created in the default notebook.
You may want to change it after creating notebooks.
It can be changed from **Inkdrop** > **Preferences** > **General** > **Default notebook**.

![preferences](/images/organize-notebooks_default-notebook.png)

## View notebook-specific notes

To view the notes belonging to a specific notebook:

- Click {% icon name="arrow-down-1" /%} next to the notebook's title.

When a notebook is expanded, the note list shows the notebook's direct notes. The **Project** notebook in the image below has only one note.

![Expanded notebook](/images/organize-notebooks_notebook_expanded.png)

When a notebook is collapsed, the note list shows direct notes from the collapsed notebook and all of its sub-notebooks.

![Collapsed notebook](/images/organize-notebooks_notebook_collapsed.png)

## See which notebook a note is in

When the note list mixes notes from several notebooks, each note shows its notebook's icon and path above the title.
This applies to **All Notes**, tags, statuses, search results and workspaces.

![Notebook label in the note list](/images/organize-notebooks_notebook-label.png)

- Click the path to open that notebook.
- Inside a workspace, the path is relative to the workspace.
- A long path is shortened from the start, such as `…/Sub/Notebook`.

## View notebook-specific statuses and tags

{% video src="https://site-cdn.inkdrop.app/docs/manual/workspace-view.mp4" poster="https://site-cdn.inkdrop.app/docs/manual/workspace-view.jpg" /%}

By default, the sidebar shows all notebooks, statuses, and tags fetched from the database.
They're mixed together, and it can be challenging to understand which entity belongs to which notebook.

To display entities of a specific notebook:

- Hover over the notebook and click **Detail** next to its name. You can also open a notebook and press {% kbd s="Enter" /%}.  
  The sidebar only shows sub-notebooks, statuses, and tags of the selected notebook so you can focus on specific information.

### Mobile

To display notebook-specific entities on a mobile device:

- Select the {% icon name="arrow-circle-right" /%} icon next to the notebook.  
  The sidebar shows entities specific to the selected notebook.

![Disclosure Button on Notebook List on Mobile](/images/organize-notebooks_sidebar-mobile.png)
