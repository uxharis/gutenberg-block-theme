import { InspectorControls, useBlockProps } from "@wordpress/block-editor";
import { PanelBody, SelectControl } from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";
import { useEffect } from "@wordpress/element";
import ServerSideRender from "@wordpress/server-side-render";

export default function Edit({ attributes, setAttributes }) {
  // Get all block attributes.
  const {
    postsPerPage,
    category,
    postType,
    taxonomy,
    orderby,
    order,
    blockId,
  } = attributes;

  useEffect(() => {
    if (!blockId) {
      setAttributes({
        blockId: crypto.randomUUID(),
      });
    }
  }, [blockId]);

  /*
   * ---------------------------------------------------------
   * 1. Get available Post Types from WordPress
   * ---------------------------------------------------------
   *
   * This makes the Post Type dropdown dynamic.
   * Pages and Media are excluded because this block is
   * intended for content-based post types.
   */
  const postTypes = useSelect((select) => {
    return select("core").getPostTypes({
      per_page: -1,
    });
  }, []);

  const postTypeOptions = (postTypes || [])
    .filter(
      (type) =>
        type.viewable && type.slug !== "page" && type.slug !== "attachment",
    )
    .map((type) => ({
      label: type.labels?.singular_name || type.name,
      value: type.slug,
    }));

  /*
   * ---------------------------------------------------------
   * 2. Get taxonomies associated with selected Post Type
   * ---------------------------------------------------------
   */
  const taxonomies = useSelect(
    (select) => {
      if (!postType) {
        return [];
      }

      return select("core").getTaxonomies({
        type: postType,
        per_page: -1,
      });
    },
    [postType],
  );

  /*
   * Only hierarchical taxonomies are considered here.
   *
   * Example:
   * category      → hierarchical → included
   * post_tag      → non-hierarchical → excluded
   */
  const hierarchicalTaxonomies = (taxonomies || []).filter(
    (taxonomyItem) => taxonomyItem.hierarchical,
  );

  const taxonomyOptions = hierarchicalTaxonomies.map((taxonomyItem) => ({
    label: taxonomyItem.name,
    value: taxonomyItem.slug,
  }));

  /*
   * If taxonomy attribute is empty, use the first available
   * hierarchical taxonomy as a fallback.
   */
  const selectedTaxonomy =
    taxonomy || hierarchicalTaxonomies[0]?.slug || "category";

  /*
   * ---------------------------------------------------------
   * 3. Get terms for selected taxonomy
   * ---------------------------------------------------------
   */
  const categories = useSelect(
    (select) => {
      if (!selectedTaxonomy) {
        return [];
      }

      return select("core").getEntityRecords("taxonomy", selectedTaxonomy, {
        per_page: 100,
      });
    },
    [selectedTaxonomy],
  );

  const categoryOptions = [
    {
      label: __("All Categories", "custom-block-theme"),
      value: 0,
    },
    ...(categories || []).map((term) => ({
      label: term.name,
      value: term.id,
    })),
  ];

  /*
   * ---------------------------------------------------------
   * 4. Fetch posts for Editor Preview
   * ---------------------------------------------------------
   *
   * The query changes when:
   * - Post Type changes
   * - Taxonomy changes
   * - Category changes
   * - Order By changes
   * - Order changes
   * uxh
   */

  /*
   * ---------------------------------------------------------
   * 5. Block wrapper
   * ---------------------------------------------------------
   */
  const blockProps = useBlockProps();

  return (
    <>
      <InspectorControls>
        <PanelBody
          title={__("Latest Posts Settings", "custom-block-theme")}
          initialOpen={true}
        >
          {/* Post Type selector */}
          <SelectControl
            label={__("Post Type", "custom-block-theme")}
            value={postType}
            options={postTypeOptions}
            onChange={(value) =>
              setAttributes({
                postType: value,
                taxonomy: "",
                category: 0,
              })
            }
          />

          {/* Taxonomy selector */}
          <SelectControl
            label={__("Taxonomy", "custom-block-theme")}
            value={selectedTaxonomy}
            options={taxonomyOptions}
            onChange={(value) =>
              setAttributes({
                taxonomy: value,
                category: 0,
              })
            }
          />

          {/* Category / Term selector */}
          <SelectControl
            label={__("Category", "custom-block-theme")}
            value={category}
            options={categoryOptions}
            onChange={(value) =>
              setAttributes({
                category: Number(value),
              })
            }
          />

          {/* Order By */}
          <SelectControl
            label={__("Order By", "custom-block-theme")}
            value={orderby}
            options={[
              {
                label: __("Date", "custom-block-theme"),
                value: "date",
              },
              {
                label: __("Title", "custom-block-theme"),
                value: "title",
              },
            ]}
            onChange={(value) =>
              setAttributes({
                orderby: value,
              })
            }
          />

          {/* Order */}
          <SelectControl
            label={__("Order", "custom-block-theme")}
            value={order}
            options={[
              {
                label: __("Descending", "custom-block-theme"),
                value: "desc",
              },
              {
                label: __("Ascending", "custom-block-theme"),
                value: "asc",
              },
            ]}
            onChange={(value) =>
              setAttributes({
                order: value,
              })
            }
          />
        </PanelBody>
      </InspectorControls>

      <div {...blockProps}>
        <ServerSideRender
          block="custom-block-theme/latest-posts"
          attributes={attributes}
        />
      </div>
    </>
  );
}
