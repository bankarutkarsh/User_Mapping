import React, { useEffect } from 'react';
import '../Styles/home.scss';
import Members from './Members';
import Admin from './Admin';
import { useDispatch, useSelector } from 'react-redux';
import { useMsal } from '@azure/msal-react';
import { setMembers, setUsers, setMe } from '../redux/user.slice';
import api from '../auth/apiClient';

function Home() {
  let dispatch = useDispatch();
  let { members, flag, me } = useSelector((state) => state.userApp);
  const { instance, accounts } = useMsal();
  const account = instance.getActiveAccount() ?? accounts[0];
  const isAdmin = me?.roles?.includes('Admin'); // UI convenience only. The gateway enforces it.

  // Who am I and what are my roles? Asked once.
  useEffect(() => {
    api.get('/me').then((r) => dispatch(setMe(r.data))).catch(console.error);
  }, [dispatch]);

  // Your existing refetch-on-flag logic, now through the gateway.
  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await api.get('/users');
        dispatch(setUsers(response.data.users));
      } catch (error) {
        console.error('Could not load users:', error);
      }
    }
    fetchUser();
  }, [flag, dispatch]);

  return (
    <div id='app'>
      <div className='containerBox'>
        <div className='columns is-gapless'>
          <div className='column is-3'>
            <aside className='menu'>
              <ul className='menu-list'>
                <div className='menu-list__profile media'>
                  <div className='media-left'>
                    <figure className='image'>
                      <img alt='' src='https://media.easy-peasy.ai/4e600a82-8aac-4abb-95cd-f87cc9125a0f/18ea5802-d34e-4fbb-91e2-99baebb2eac9_medium.webp' />
                    </figure>
                  </div>
                  <div className='media-content'>
                    <p className='title is-5 font-color-white'>{account?.name}</p>
                  </div>
                </div>
                <div className='menu-list__main is-uppercase has-text-left'>
                  {isAdmin && (
                    <li>
                      <button type='button' className={members ? 'subtitle is-7' : 'subtitle is-7 active'} onClick={() => dispatch(setMembers(false))}>
                        <i className='fas fa-cubes' />
                        Dashboard
                      </button>
                    </li>
                  )}
                  <li>
                    <button type='button' className={members ? 'subtitle is-7 active' : 'subtitle is-7'} onClick={() => dispatch(setMembers(true))}>
                      <i className='fas fa-user' /> Members
                    </button>
                  </li>
                  <li>
                    <button type='button' className='subtitle is-7' onClick={() => instance.logoutRedirect({ account })}>
                      <i className='fas fa-user' /> Sign out
                    </button>
                  </li>
                </div>
              </ul>
            </aside>
          </div>
          {members || !isAdmin ? <Members /> : <Admin />}
        </div>
      </div>
    </div>
  );
}

export default Home;