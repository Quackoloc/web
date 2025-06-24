import { UserGateway } from '../../ports/user.gateway.ts';
import type { UserDto } from '../../dtos/user.dto.ts';

export class InMemoryUserGateway extends UserGateway {
  constructor() {
    super();
  }

  reloadIdentity(): Promise<UserDto> {
    return Promise.resolve({
      id: Math.random(),
      email: 'john@doe.fr',
      firstname: 'John',
      lastname: 'Doe',
      avatar:
        'https://static.wikia.nocookie.net/roblox/images/a/a8/JohnDoeROBLOXAvatar2011.png/revision/latest/scale-to-width/360?cb=20180714112000',
      colocation: null,
    });
  }
}
