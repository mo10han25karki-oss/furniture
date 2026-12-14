import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Icons } from "@/components/ui/icons"
import { Input } from "@/components/ui/input"

const MIN = 0
const MAX = 99

const quantitySchema = z.object({
  quantity: z
    .number({ error: "Please enter a quantity" })
    .int("Only whole numbers are allowed")
    .min(MIN, `Quantity can't be lower than ${MIN}`)
    .max(MAX, `Quantity can't be more than ${MAX}`),
})

type QuantityValues = z.infer<typeof quantitySchema>

function Editable() {
  const form = useForm<QuantityValues>({
    resolver: zodResolver(quantitySchema),
    defaultValues: { quantity: 1 },
    mode: "onChange",
  })

  function onSubmit(values: QuantityValues) {
    console.log("Add to cart:", values)
    // TODO: call your add-to-cart API here
    toast.success("You have added the product to the cart.")
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-row justify-between"
      >
        <FormField
          control={form.control}
          name="quantity"
          render={({ field }) => {
            const value = Number.isNaN(field.value) ? MIN : field.value

            return (
              <FormItem>
                <div className="flex items-center">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="size-8 shrink-0 rounded-r-none"
                    aria-label="Decrease quantity"
                    disabled={value <= MIN}
                    onClick={() =>
                      form.setValue("quantity", Math.max(MIN, value - 1), {
                        shouldValidate: true,
                      })
                    }
                  >
                    <Icons.minus className="size-3" />
                  </Button>
                  <FormControl>
                    <Input
                      type="number"
                      inputMode="numeric"
                      min={MIN}
                      max={MAX}
                      step={1}
                      className="h-8 w-16 rounded-none border-x-0 text-center"
                      name={field.name}
                      ref={field.ref}
                      onBlur={field.onBlur}
                      value={Number.isNaN(field.value) ? "" : field.value}
                      // Block characters that allow decimals or negatives
                      onKeyDown={(e) => {
                        if ([".", ",", "e", "E", "-", "+"].includes(e.key)) {
                          e.preventDefault()
                        }
                      }}
                      onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    />
                  </FormControl>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="size-8 shrink-0 rounded-l-none"
                    aria-label="Increase quantity"
                    disabled={value >= MAX}
                    onClick={() =>
                      form.setValue("quantity", Math.min(MAX, value + 1), {
                        shouldValidate: true,
                      })
                    }
                  >
                    <Icons.plus className="size-3" />
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )
          }}
        />

        <Button
          type="button"
          aria-label="Delete cart item"
          variant="outline"
          size="icon"
          className="size-8"
        >
          <Icons.trash className="size-4" aria-hidden="true" />
          <span className="sr-only">Delete Item</span>
        </Button>
      </form>
    </Form>
  )
}

export default Editable
