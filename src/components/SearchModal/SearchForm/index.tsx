import { useRouter } from 'next/router';
import React, { useState } from 'react';

import { thereOrNot, whetherPossible, largeAreas, sortOrderTypes } from '../../../data';
import { CloseIcon } from '../../../icons';
import { parseSearchParams, serializeSearchParams, sortOrderToCode } from '../../../lib/cafes/search-params';
import * as gtag from '../../../lib/gtag';
import { Button } from '../../Button';

import { FilteringInput } from './FilteringInput';
import { FilteringSelect } from './FilteringSelect';

export const SearchForm: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const router = useRouter();
  const { query } = router.query;
  const params = parseSearchParams(typeof query === 'string' ? query : '');
  const boolToCode = (value: boolean) => (value ? '1' : '0');
  const [largeArea, setLargeArea] = useState<string>(params.areaCode);
  const [keyword, setKeyword] = useState<string>(params.keyword);
  const [wifi, setWifi] = useState<string>(boolToCode(params.wifi));
  const [privateRoom, setPrivateRoom] = useState<string>(boolToCode(params.privateRoom));
  const [noSmoking, setNoSmoking] = useState<string>(boolToCode(params.nonSmoking));
  const [parking, setParking] = useState<string>(boolToCode(params.parking));
  const [pet, setPet] = useState<string>(boolToCode(params.petAllowed));
  const [card, setCard] = useState<string>(boolToCode(params.cardAccepted));
  const [sortOrder, setSortOrder] = useState<string>(sortOrderToCode(params.sortOrder));

  const handleSearch = () => {
    const query = serializeSearchParams({
      start: 1,
      areaCode: largeArea,
      keyword,
      wifi: wifi === '1',
      privateRoom: privateRoom === '1',
      nonSmoking: noSmoking === '1',
      parking: parking === '1',
      petAllowed: pet === '1',
      cardAccepted: card === '1',
      openNow: params.openNow,
      sortOrder: sortOrder === '1' ? 'name' : sortOrder === '3' ? 'area' : 'recommended',
    });
    void router.push(`/search/${query}`);

    onClose();
    gtag.event({
      action: 'search_cafe',
      category: 'Cafe Search',
      label: `${
        largeArea
          ? `large_area: ${largeAreas.filter((area) => area.code === largeArea)[0].name}, `
          : ''
      }${keyword ? `keyword: ${keyword}, ` : ''}${Number(wifi) ? 'wifi, ' : ''}${
        Number(privateRoom) ? 'private_room, ' : ''
      }${Number(noSmoking) ? 'no_smoking, ' : ''}${Number(parking) ? 'parking, ' : ''}${
        Number(pet) ? 'pet, ' : ''
      }${Number(card) ? 'card, ' : ''}sort_order: ${
        sortOrderTypes.filter((order) => order.code === sortOrder)[0].name
      }`,
    });
  };

  const handleResetSearchParams = () => {
    setLargeArea('Z011');
    setKeyword('');
    setWifi('0');
    setPrivateRoom('0');
    setNoSmoking('0');
    setParking('0');
    setPet('0');
    setCard('0');
    setSortOrder('4');
  };

  return (
    <div className='modal-box flex flex-col justify-center max-w-lg h-full sm:h-3/4 w-full bg-surface text-ink overflow-y-scroll'>
      <div className='max-w-sm w-full m-auto'>
        <div className='flex justify-between text-ink'>
          <h2 className='text-2xl font-semibold'>検索条件</h2>
          <div className='modal-action mt-0'>
            <button type='button' onClick={onClose} aria-label='閉じる'>
              <CloseIcon />
            </button>
          </div>
        </div>
        <div className='flex flex-col my-4 text-ink'>
          <div className='m-3'>
            <FilteringSelect
              label='都道府県'
              name='large_area'
              data={largeAreas}
              state={largeArea}
              setState={setLargeArea}
            />
          </div>
          <div className='m-3'>
            <FilteringInput
              label='キーワード'
              name='keyword'
              placeholder='店名、住所、駅名など'
              state={keyword}
              setState={setKeyword}
            />
          </div>
          <div className='m-3'>
            <FilteringSelect
              label='Wifi'
              name='wifi'
              data={thereOrNot}
              state={wifi}
              setState={setWifi}
            />
          </div>
          <div className='m-3'>
            <FilteringSelect
              label='個室'
              name='private_room'
              data={thereOrNot}
              state={privateRoom}
              setState={setPrivateRoom}
            />
          </div>
          <div className='m-3'>
            <FilteringSelect
              label='禁煙席'
              name='no_smoking'
              data={thereOrNot}
              state={noSmoking}
              setState={setNoSmoking}
            />
          </div>
          <div className='m-3'>
            <FilteringSelect
              label='駐車場'
              name='parking'
              data={thereOrNot}
              state={parking}
              setState={setParking}
            />
          </div>
          <div className='m-3'>
            <FilteringSelect
              label='ペット'
              name='pet'
              data={whetherPossible}
              state={pet}
              setState={setPet}
            />
          </div>
          <div className='m-3'>
            <FilteringSelect
              label='カード決済'
              name='card'
              data={whetherPossible}
              state={card}
              setState={setCard}
            />
          </div>
          <div className='m-3'>
            <FilteringSelect
              label='並び順'
              name='order'
              data={sortOrderTypes}
              state={sortOrder}
              setState={setSortOrder}
            />
          </div>
        </div>
        <div className='flex justify-between max-w-xs m-auto'>
          <Button
            label='リセット'
            btnColor='btn-accent'
            size='small'
            onClick={handleResetSearchParams}
          />
          <Button label='検索' size='large' onClick={handleSearch} />
        </div>
      </div>
    </div>
  );
};
