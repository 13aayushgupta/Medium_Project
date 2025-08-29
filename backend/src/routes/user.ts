import { PrismaClient } from "@prisma/client/edge";
import { withAccelerate } from "@prisma/extension-accelerate";
import { Hono } from "hono";
import { sign } from "hono/jwt";
import { signupInput, signinInput } from "@13aayushgupta/medium-common-package";

export const userRouter = new Hono<{
    Bindings: {
        DATABASE_URL: string,
        JWT_SECRET: string
    }
}>();

userRouter.post("/signup", async (c) => {

    const body = await c.req.json();
    const { success } = signupInput.safeParse(body);
    if (!success) {
        c.status(411);
        return c.json({
            message: "Incorrect inputs!"
        })
    }
    const prisma = new PrismaClient({
        datasourceUrl: c.env.DATABASE_URL,
    }).$extends(withAccelerate())

    try {
        const user = await prisma.user.create({
            data: {
                email: body.email,
                username: body.username,
                password: body.password
            }
        })
        const jwt = await sign({
            id: user.id
        }, c.env.JWT_SECRET);

        return c.json({
            jwt
        })
    } catch (e) {
        console.log(e);
        c.status(411);
        return c.json({
            message: "Unknown Error!"
        })
    }

});

userRouter.post("/signin", async (c) => {

    const body = await c.req.json();

    const { success } = signinInput.safeParse(body);
    if (!success) {
        c.status(411);
        return c.json({
            message: "Incorrect inputs!"
        })
    }

    const prisma = new PrismaClient({
        datasourceUrl: c.env.DATABASE_URL,
    }).$extends(withAccelerate())

    try {
        const user = await prisma.user.findFirst({
            where: {
                username: body.username,
                password: body.password,
            }
        })
        if (!user) {
            c.status(403);
            return c.json({
                message: "Unauthorized attempt!"
            })
        }
        const jwt = await sign({
            id: user.id
        }, c.env.JWT_SECRET);

        return c.json({
            jwt
        })
    } catch (e) {
        console.log(e);
        c.status(411);
        return c.json({
            message: "Unknown Error!"
        })
    }
})