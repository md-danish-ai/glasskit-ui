"use client";

import * as React from "react";
import { ChevronRightIcon, FolderOpenIcon, SearchIcon, SparklesIcon } from "lucide-react";
import { Button } from "@ui/button";
import { ButtonGroup } from "@ui/button-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@ui/card";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@ui/combobox";
import { DirectionProvider } from "@ui/direction";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@ui/empty";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@ui/field";
import { Input } from "@ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@ui/input-group";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@ui/item";
import { NativeSelect, NativeSelectOption } from "@ui/native-select";

const FRAMEWORK_OPTIONS = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI"];

export function RegistryAdditionsSection() {
  const [selectedFramework, setSelectedFramework] = React.useState<string | null>("Next.js");
  const [dir, setDir] = React.useState<"ltr" | "rtl">("ltr");

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Button Group</CardTitle>
          <CardDescription>Grouped toolbar controls</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <ButtonGroup>
            <Button variant="outline" size="sm">
              Tokens
            </Button>
            <Button variant="outline" size="sm">
              Preview
            </Button>
            <Button variant="outline" size="sm">
              Export
            </Button>
          </ButtonGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Input Group</CardTitle>
          <CardDescription>Inputs with inline icons & actions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon className="size-4" />
            </InputGroupAddon>
            <InputGroupInput placeholder="Search glass tokens..." />
            <InputGroupButton variant="ghost" size="xs">
              Go
            </InputGroupButton>
          </InputGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Native Select</CardTitle>
          <CardDescription>Accessible browser-native dropdown</CardDescription>
        </CardHeader>
        <CardContent>
          <NativeSelect defaultValue="frosted">
            <NativeSelectOption value="frosted">Frosted Light</NativeSelectOption>
            <NativeSelectOption value="smoked">Smoked Dark</NativeSelectOption>
            <NativeSelectOption value="aurora">Aurora</NativeSelectOption>
            <NativeSelectOption value="daylight">Daylight Paper</NativeSelectOption>
          </NativeSelect>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Combobox</CardTitle>
          <CardDescription>Filterable Base UI combobox</CardDescription>
        </CardHeader>
        <CardContent>
          <Combobox
            items={FRAMEWORK_OPTIONS}
            value={selectedFramework}
            onValueChange={setSelectedFramework}
          >
            <ComboboxInput placeholder="Choose framework..." showClear />
            <ComboboxContent>
              <ComboboxEmpty>No framework found.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Field</CardTitle>
          <CardDescription>Structured label, control & helper text</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="glass-theme-name">Theme Name</FieldLabel>
              <Input id="glass-theme-name" placeholder="Aurora Frosted" />
              <FieldDescription>Saved into styles/glass-customizer.css</FieldDescription>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Direction</CardTitle>
          <CardDescription>Switch LTR / RTL layout direction</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={dir === "ltr" ? "default" : "outline"}
              onClick={() => setDir("ltr")}
            >
              LTR
            </Button>
            <Button
              size="sm"
              variant={dir === "rtl" ? "default" : "outline"}
              onClick={() => setDir("rtl")}
            >
              RTL
            </Button>
          </div>
          <DirectionProvider dir={dir}>
            <div
              dir={dir}
              className="flex items-center justify-between rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs"
            >
              <span>Active direction</span>
              <span className="font-mono uppercase">{dir}</span>
            </div>
          </DirectionProvider>
        </CardContent>
      </Card>

      <Card className="md:col-span-2 lg:col-span-1">
        <CardHeader>
          <CardTitle className="text-base">Empty</CardTitle>
          <CardDescription>Structured empty-state layout</CardDescription>
        </CardHeader>
        <CardContent>
          <Empty className="p-4">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FolderOpenIcon className="size-4" />
              </EmptyMedia>
              <EmptyTitle>No saved presets</EmptyTitle>
              <EmptyDescription>Create a glass preset to reuse across projects.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm" variant="outline">
                New Preset
              </Button>
            </EmptyContent>
          </Empty>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-base">Item</CardTitle>
          <CardDescription>Display list rows with media, copy, and actions</CardDescription>
        </CardHeader>
        <CardContent>
          <ItemGroup className="gap-2.5">
            <Item variant="outline">
              <ItemMedia variant="icon">
                <SparklesIcon className="size-4" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Master Glass Stylesheet</ItemTitle>
                <ItemDescription>styles/glass-customizer.css</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button size="icon-sm" variant="ghost" aria-label="Open stylesheet">
                  <ChevronRightIcon className="size-4" />
                </Button>
              </ItemActions>
            </Item>
          </ItemGroup>
        </CardContent>
      </Card>
    </div>
  );
}
