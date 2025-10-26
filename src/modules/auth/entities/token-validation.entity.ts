import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class TokenValidationUser {
  @Field()
  id: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  username?: string;

  @Field({ nullable: true })
  firstName?: string;

  @Field({ nullable: true })
  lastName?: string;

  @Field(() => [String])
  roles: string[];

  @Field(() => [String])
  permissions: string[];
}

@ObjectType()
export class TokenValidationOrganization {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field()
  slug: string;
}

@ObjectType()
export class TokenValidationResponse {
  @Field(() => TokenValidationUser)
  user: TokenValidationUser;

  @Field(() => TokenValidationOrganization)
  organization: TokenValidationOrganization;
}

