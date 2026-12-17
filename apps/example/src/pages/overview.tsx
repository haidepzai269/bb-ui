import { ArrowRightIcon } from "lucide-react";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@pp-techs/bb-ui/components/item";

import { DemoSection } from "../components/demo-section";
import { blockPages, componentPages } from "../nav";

export function OverviewPage() {
  return (
    <>
      <DemoSection
        title="Blocks"
        description="Realistic screens built from the components, with fake data."
        className="items-stretch"
      >
        <ItemGroup className="w-full">
          {blockPages.map((page) => (
            <Item key={page.id} variant="outline" render={<a href={`#/${page.id}`} />}>
              <ItemMedia variant="icon">
                <page.icon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{page.title}</ItemTitle>
                <ItemDescription>{page.description}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <ArrowRightIcon className="size-4" />
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </DemoSection>
      <DemoSection
        title={`Components (${componentPages.length})`}
        description="Every component of @pp-techs/bb-ui has a page with its main variants and states."
      >
        {componentPages.map((page) => (
          <Badge key={page.id} variant="secondary" render={<a href={`#/${page.id}`} />}>
            {page.title}
          </Badge>
        ))}
      </DemoSection>
    </>
  );
}
