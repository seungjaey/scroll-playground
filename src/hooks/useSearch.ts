import { useQuery, useSuspenseQuery } from '@tanstack/react-query';
import axios from 'axios';
import { z } from 'zod';
import { filter, flat, map, pipe, toArray } from '@fxts/core';

const GetSearchResponseScheme = z.object({
  success: z.boolean(),
  message: z.null(),
  data: z.object({
    topSections: z.array(z.unknown()),
    listSections: z.array(
      z.object({
        view: z.object({ sectionCode: z.string(), version: z.string() }),
        data: z.object({
          items: z.array(
            z.union([
              z.object({
                no: z.number(),
                name: z.string(),
                shortDescription: z.string(),
                listImageUrl: z.string(),
                productVerticalMediumUrl: z.string(),
                salesPrice: z.number(),
                discountedPrice: z.number(),
                discountRate: z.number(),
                isBuyNow: z.boolean(),
                isPurchaseStatus: z.boolean(),
                isGiftable: z.boolean(),
                isSoldOut: z.boolean(),
                soldOutTitle: z.string(),
                soldOutText: z.string(),
                isOnlyAdult: z.boolean(),
                tags: z.array(
                  z.object({
                    code: z.string(),
                    name: z.string(),
                    type: z.string(),
                  }),
                ),
                isMultiplePrice: z.boolean(),
                groupProduct: z.object({
                  isGroup: z.boolean(),
                  isNotRepresentative: z.boolean(),
                }),
                productStatus: z.object({
                  indirect: z.string(),
                  direct: z.string(),
                }),
                notPurchaseMessage: z.string(),
                deliveryTypeNames: z.array(z.string()),
                deliveryTypeInfos: z.array(z.object({ type: z.string(), description: z.string() })),
                stickers: z.array(z.unknown()),
                stickersV2: z.array(z.unknown()),
                canRestockNotify: z.boolean(),
                productViewStatus: z.string(),
                adInfo: z.null(),
                position: z.number(),
                reviewCount: z.string(),
                shortUrl: z.null(),
              }),
              z.object({
                no: z.number(),
                name: z.string(),
                shortDescription: z.string(),
                listImageUrl: z.string(),
                productVerticalMediumUrl: z.string(),
                salesPrice: z.number(),
                discountedPrice: z.null(),
                discountRate: z.number(),
                isBuyNow: z.boolean(),
                isPurchaseStatus: z.boolean(),
                isGiftable: z.boolean(),
                isSoldOut: z.boolean(),
                soldOutTitle: z.string(),
                soldOutText: z.string(),
                isOnlyAdult: z.boolean(),
                tags: z.array(z.unknown()),
                isMultiplePrice: z.boolean(),
                groupProduct: z.object({
                  isGroup: z.boolean(),
                  isNotRepresentative: z.boolean(),
                }),
                productStatus: z.object({
                  indirect: z.string(),
                  direct: z.string(),
                }),
                notPurchaseMessage: z.string(),
                deliveryTypeNames: z.array(z.string()),
                deliveryTypeInfos: z.array(z.object({ type: z.string(), description: z.string() })),
                stickers: z.array(z.unknown()),
                stickersV2: z.array(z.unknown()),
                canRestockNotify: z.boolean(),
                productViewStatus: z.string(),
                adInfo: z.null(),
                position: z.number(),
                reviewCount: z.string(),
                shortUrl: z.null(),
              }),
              z.object({
                no: z.number(),
                name: z.string(),
                shortDescription: z.string(),
                listImageUrl: z.string(),
                productVerticalMediumUrl: z.string(),
                salesPrice: z.number(),
                discountedPrice: z.null(),
                discountRate: z.number(),
                isBuyNow: z.boolean(),
                isPurchaseStatus: z.boolean(),
                isGiftable: z.boolean(),
                isSoldOut: z.boolean(),
                soldOutTitle: z.string(),
                soldOutText: z.string(),
                isOnlyAdult: z.boolean(),
                tags: z.array(
                  z.object({
                    code: z.string(),
                    name: z.string(),
                    type: z.string(),
                  }),
                ),
                isMultiplePrice: z.boolean(),
                groupProduct: z.object({
                  isGroup: z.boolean(),
                  isNotRepresentative: z.boolean(),
                }),
                productStatus: z.object({
                  indirect: z.string(),
                  direct: z.string(),
                }),
                notPurchaseMessage: z.string(),
                deliveryTypeNames: z.array(z.string()),
                deliveryTypeInfos: z.array(z.object({ type: z.string(), description: z.string() })),
                stickers: z.array(z.unknown()),
                stickersV2: z.array(z.unknown()),
                canRestockNotify: z.boolean(),
                productViewStatus: z.string(),
                adInfo: z.null(),
                position: z.number(),
                reviewCount: z.string(),
                shortUrl: z.null(),
              }),
              z.object({
                no: z.number(),
                name: z.string(),
                shortDescription: z.string(),
                listImageUrl: z.string(),
                productVerticalMediumUrl: z.string(),
                salesPrice: z.number(),
                discountedPrice: z.number(),
                discountRate: z.number(),
                isBuyNow: z.boolean(),
                isPurchaseStatus: z.boolean(),
                isGiftable: z.boolean(),
                isSoldOut: z.boolean(),
                soldOutTitle: z.string(),
                soldOutText: z.string(),
                isOnlyAdult: z.boolean(),
                tags: z.array(z.unknown()),
                isMultiplePrice: z.boolean(),
                groupProduct: z.object({
                  isGroup: z.boolean(),
                  isNotRepresentative: z.boolean(),
                }),
                productStatus: z.object({
                  indirect: z.string(),
                  direct: z.string(),
                }),
                notPurchaseMessage: z.string(),
                deliveryTypeNames: z.array(z.string()),
                deliveryTypeInfos: z.array(z.object({ type: z.string(), description: z.string() })),
                stickers: z.array(z.unknown()),
                stickersV2: z.array(z.unknown()),
                canRestockNotify: z.boolean(),
                productViewStatus: z.string(),
                adInfo: z.null(),
                position: z.number(),
                reviewCount: z.string(),
                shortUrl: z.null(),
              }),
            ]),
          ),
        }),
      }),
    ),
    meta: z.object({
      pagination: z.object({
        total: z.number(),
        count: z.number(),
        perPage: z.number(),
        currentPage: z.number(),
        totalPages: z.number(),
      }),
      queryId: z.string(),
      actualSite: z.string(),
      targetSite: z.string(),
      actualKeyword: z.string(),
      experiment: z.null(),
      adProductNos: z.array(z.unknown()),
    }),
    sortSections: z.array(
      z.object({
        view: z.object({ sectionCode: z.string(), version: z.string() }),
        data: z.object({
          items: z.array(z.object({ type: z.string(), name: z.string() })),
        }),
      }),
    ),
    filterSections: z.array(
      z.object({
        view: z.object({ sectionCode: z.string(), version: z.string() }),
        data: z.object({
          items: z.array(
            z.object({
              name: z.string(),
              key: z.string(),
              template: z.string(),
              isQuick: z.boolean(),
              values: z.array(
                z.object({
                  key: z.string(),
                  name: z.string(),
                  value: z.string(),
                  productCounts: z.number(),
                  iconUrl: z.null(),
                  isQuick: z.boolean(),
                  quickPosition: z.number(),
                }),
              ),
            }),
          ),
        }),
      }),
    ),
  }),
});

type GetSearchResponse = z.infer<typeof GetSearchResponseScheme>;

const useSearch = (keyword: string) => {
  return useSuspenseQuery({
    queryKey: ['search', keyword],
    queryFn: async () => {
      const { data } = await axios.get<GetSearchResponse>(
        'https://api.stg.kurly.com/search/v4/sites/market/normal-search',
        {
          params: { keyword },
        },
      );
      return data;
    },
    select: (response) => {
      return pipe(
        response.data.listSections,
        filter((section) => {
          return section.view.sectionCode === 'PRODUCT_LIST';
        }),
        map((section) => {
          return section.data.items;
        }),
        flat,
        toArray,
      );
    },
    staleTime: 1000 * 60 * 10,
  });
};

export { useSearch };
