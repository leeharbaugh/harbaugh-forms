"use client";

import { Button } from "@/components/ui/button";
import { AppCheckbox } from "@/components/ui/app-checkbox";
import { FormActions } from "@/components/ui/form-actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  FIELD_DATA_TYPES,
  FIELD_STATUSES,
  FIELD_WIDGET_TYPES,
  type Field,
  type FieldAdminInput,
  type FieldStatus,
  type FieldWidgetType,
  findSimilarCatalogFields,
  formatFieldReference,
  formatFieldDataType,
  formatFieldStatus,
  formatFieldWidgetType,
  isBooleanField,
  SIMILAR_FIELD_WARNING,
  validateFieldAdminInput,
} from "@/lib/types/field";
import { FieldSourceFormFields } from "@/components/forms/field-source-form-fields";
import { useMemo } from "react";

type FieldFormProps = {
  value: FieldAdminInput;
  onChange: (value: FieldAdminInput) => void;
  onSubmit: () => void;
  onCancel: () => void;
  isSubmitting: boolean;
  error: string | null;
  mode: "create" | "edit" | "view";
  fieldId?: string | null;
  existingFields?: Pick<
    Field,
    "id" | "field_key" | "field_label" | "field_name" | "status"
  >[];
};

export function FieldForm({
  value,
  onChange,
  onSubmit,
  onCancel,
  isSubmitting,
  error,
  mode,
  fieldId = null,
  existingFields = [],
}: FieldFormProps) {
  const readOnly = mode === "view";

  const widgetTypeOptions = useMemo(() => {
    const options = new Set<FieldWidgetType>(FIELD_WIDGET_TYPES);
    const currentWidgetType = value.field_widget_type.trim().toLowerCase();

    if (
      currentWidgetType &&
      !options.has(currentWidgetType as FieldWidgetType)
    ) {
      options.add(currentWidgetType as FieldWidgetType);
    }

    return [...options];
  }, [value.field_widget_type]);

  const similarFields = useMemo(() => {
    if (mode !== "create") {
      return [];
    }

    return findSimilarCatalogFields(value, existingFields);
  }, [existingFields, mode, value.field_key, value.field_label]);

  const setField = <K extends keyof FieldAdminInput>(
    key: K,
    fieldValue: FieldAdminInput[K],
  ) => {
    onChange({ ...value, [key]: fieldValue });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (readOnly) return;
    if (validateFieldAdminInput(value)) return;
    onSubmit();
  };

  const validationError = readOnly ? null : validateFieldAdminInput(value);
  const showDefaultChecked = isBooleanField(value);

  const actions = (
    <FormActions>
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        disabled={isSubmitting}
      >
        {readOnly ? "Close" : "Cancel"}
      </Button>
      {!readOnly && (
        <Button type="submit" disabled={isSubmitting || !!validationError}>
          {isSubmitting
            ? "Saving…"
            : mode === "create"
              ? "Add field"
              : "Save changes"}
        </Button>
      )}
    </FormActions>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {!readOnly && actions}
      <p className="text-sm text-muted-foreground">
        Fields represent reusable business concepts and may be used on multiple
        forms. Prefer generic field keys (for example{" "}
        <code className="text-xs">broker_signs_in_lieu_checkbox</code>) over
        form-specific names (for example{" "}
        <code className="text-xs">listing_broker_signature_checkbox</code>).
        Template PDF placement is managed in each form&apos;s PDF Field Editor.
      </p>

      {mode === "create" && similarFields.length > 0 && (
        <div className="rounded-md border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground">
          <p>{SIMILAR_FIELD_WARNING}</p>
          <ul className="mt-2 space-y-1 text-xs">
            {similarFields.slice(0, 5).map((field) => (
              <li key={field.id} className="font-mono">
                {field.field_key}
                {field.field_label?.trim() || field.field_name?.trim()
                  ? ` · ${field.field_label?.trim() || field.field_name?.trim()}`
                  : ""}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {fieldId != null && (
          <div className="space-y-2">
            <Label htmlFor="field_reference_id">ID</Label>
            <Input
              id="field_reference_id"
              value={formatFieldReference(fieldId)}
              disabled
              readOnly
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="field_key">Field key *</Label>
          <Input
            id="field_key"
            value={value.field_key}
            onChange={(event) =>
              setField("field_key", event.target.value.toUpperCase())
            }
            disabled={readOnly}
            required
            placeholder="CLIENT_NAME"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="field_name">Field name</Label>
          <Input
            id="field_name"
            value={value.field_name}
            onChange={(event) => setField("field_name", event.target.value)}
            disabled={readOnly}
            placeholder="Defaults to field key"
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="field_label">Field label *</Label>
          <Input
            id="field_label"
            value={value.field_label}
            onChange={(event) => setField("field_label", event.target.value)}
            disabled={readOnly}
            required
            placeholder="Contact name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="field_data_type">Data type *</Label>
          <Select
            id="field_data_type"
            value={value.field_data_type}
            onChange={(event) =>
              setField("field_data_type", event.target.value)
            }
            disabled={readOnly}
            required
          >
            {FIELD_DATA_TYPES.map((dataType) => (
              <option key={dataType} value={dataType}>
                {formatFieldDataType(dataType)}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="field_widget_type">Widget type *</Label>
          <Select
            id="field_widget_type"
            value={value.field_widget_type}
            onChange={(event) =>
              setField("field_widget_type", event.target.value)
            }
            disabled={readOnly}
            required
          >
            {widgetTypeOptions.map((widgetType) => (
              <option key={widgetType} value={widgetType}>
                {formatFieldWidgetType(widgetType)}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="default_value">Structural default value</Label>
          <Input
            id="default_value"
            value={value.default_value}
            onChange={(event) => setField("default_value", event.target.value)}
            disabled={readOnly}
          />
          <p className="text-sm text-muted-foreground">
            Catalog defaults may only hold universal form structure (for example
            NA). Agent or brokerage preferences belong in Private or Organization
            defaults—never Global.
          </p>
        </div>

        {showDefaultChecked && (
          <div className="space-y-2 sm:col-span-2">
            <div className="flex items-center gap-2">
              <AppCheckbox
                id="default_checked"
                checked={value.default_checked}
                onCheckedChange={(checked) =>
                  setField("default_checked", checked === true)
                }
                disabled={readOnly}
              />
              <Label htmlFor="default_checked" className="font-normal">
                Structural default checked
              </Label>
            </div>
            <p className="text-sm text-muted-foreground">
              Use this only for promulgated checkbox structure, not personal or
              brokerage preferences.
            </p>
          </div>
        )}

        {mode !== "create" && (
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              id="status"
              value={value.status}
              onChange={(event) =>
                setField("status", event.target.value as FieldStatus)
              }
              disabled={readOnly}
            >
              {FIELD_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {formatFieldStatus(status)}
                </option>
              ))}
            </Select>
          </div>
        )}

        <div className="flex items-center gap-2 sm:col-span-2">
          <AppCheckbox
            id="required"
            checked={value.required}
            onCheckedChange={(checked) =>
              setField("required", checked === true)
            }
            disabled={readOnly}
          />
          <Label htmlFor="required" className="font-normal">
            Required field
          </Label>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            rows={3}
            value={value.notes}
            onChange={(event) => setField("notes", event.target.value)}
            disabled={readOnly}
          />
        </div>
      </div>

      <FieldSourceFormFields
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        showValueMappingGuidance={false}
      />

      {(error || validationError) && (
        <p className="text-sm text-destructive">{error ?? validationError}</p>
      )}

      {actions}
    </form>
  );
}
