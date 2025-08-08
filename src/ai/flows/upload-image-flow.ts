
'use server';
/**
 * @fileOverview An AI agent that can upload an image and return a public URL.
 *
 * - uploadImage - A function that handles uploading an image from a data URI.
 * - UploadImageInput - The input type for the uploadImage function.
 * - UploadImageOutput - The return type for the uploadImage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import axios from 'axios';

const UploadImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "An image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type UploadImageInput = z.infer<typeof UploadImageInputSchema>;

const UploadImageOutputSchema = z.object({
  imageUrl: z.string().url().describe('The public URL of the uploaded image.'),
});
export type UploadImageOutput = z.infer<typeof UploadImageOutputSchema>;

export async function uploadImage(input: UploadImageInput): Promise<UploadImageOutput> {
  return uploadImageFlow(input);
}

const uploadImageFlow = ai.defineFlow(
  {
    name: 'uploadImageFlow',
    inputSchema: UploadImageInputSchema,
    outputSchema: UploadImageOutputSchema,
  },
  async (input) => {
    try {
      const base64Data = input.imageDataUri.split(',')[1];
      const params = new URLSearchParams();
      params.append('image', base64Data);

      // Using a free image hosting service (imgbb) for demonstration.
      // In a real application, you should use a more robust service like
      // Firebase Storage, Cloudinary, or your own image hosting solution.
      // This API key is public and for a free account with limitations.
      const response = await axios.post(
        `https://api.imgbb.com/1/upload?key=8c783361184063999c95c89816da8895`,
        params,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      if (response.data.success) {
        return { imageUrl: response.data.data.url };
      } else {
        throw new Error('Image upload failed: ' + response.data.error.message);
      }
    } catch (error) {
        if(axios.isAxiosError(error)) {
            console.error('Axios error uploading image:', error.response?.data);
            throw new Error('Failed to upload image due to a network error.');
        }
      console.error('Error uploading image:', error);
      throw new Error('Failed to upload image.');
    }
  }
);
