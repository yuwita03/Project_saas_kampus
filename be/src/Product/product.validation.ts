import { z } from "zod";

export class ProductValidation {

  static readonly CREATE =
    z.object({

      name:
        z.string().min(1),

      price:
        z.number(),

      category:
        z.string().min(1),

      stock:
        z.number(),

      image:
        z.string().min(1),

      description:
        z.string().min(1),

    });

  static readonly UPDATE =
    z.object({

      name:
        z.string().optional(),

      price:
        z.number().optional(),

      category:
        z.string().optional(),

      stock:
        z.number().optional(),

      image:
        z.string().optional(),

      description:
        z.string().optional(),

    });
}