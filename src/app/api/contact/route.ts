import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendContactNotification } from '@/lib/email';

// Contact form validation schema
const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    subject: z.string().min(5, 'Subject must be at least 5 characters'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
});

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Validate the form data
        const validatedData = contactSchema.parse(body);

        // Send email notification
        const emailResult = await sendContactNotification(validatedData);
        if (emailResult.error) {
            console.error('Failed to send email notification:', emailResult.error);
            return NextResponse.json(
                { error: 'Failed to send your message. Please try again later.' },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { message: 'Thank you for your message! I\'ll get back to you soon.' },
            { status: 200 }
        );

    } catch (error) {
        if (error instanceof z.ZodError) {
            // Extract the first error message for user-friendly response
            const firstError = error.issues[0];
            return NextResponse.json(
                {
                    error: firstError.message,
                    field: firstError.path[0],
                    details: error.issues
                },
                { status: 400 }
            );
        }

        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Something went wrong. Please try again later.' },
            { status: 500 }
        );
    }
}
