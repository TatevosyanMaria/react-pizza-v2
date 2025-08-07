import React from 'react';
import qs from 'qs';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../redux/store';
import { list } from '../components/Sort';
import {
  Categories,
  Sort,
  Pagination,
  Skeleton,
  PizzaBlock,
} from '../components';
import { selectFilter } from '../redux/filter/selectors';
import { selectPizzaData } from '../redux/pizza/selectors';
import {
  setCategoryId,
  setCurrentPage,
  setFilters,
} from '../redux/filter/slice';
import { fetchPizzas } from '../redux/pizza/asyncActions';
import { FetchPizzasParams } from '../redux/pizza/types';
import { SortProperty } from '../redux/filter/types';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const isMounted = React.useRef(false);

  const { items, status } = useSelector(selectPizzaData);
  const { categoryId, sort, currentPage, searchValue } =
    useSelector(selectFilter);

  const isSearch = React.useRef(false);

  const onChangeCategory = React.useCallback((idx: number) => {
    dispatch(setCategoryId(idx));

    dispatch(setCurrentPage(1));
  }, []);

  const onChangePage = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  const getPizzas = () => {
    const params: FetchPizzasParams = {
      sortBy: sort.sortProperty.replace('-', ''),
      order: sort.sortProperty.includes('-') ? 'asc' : 'desc',
      page: currentPage,
      limit: 4,
      ...(searchValue && { search: searchValue }),
      ...(categoryId > 0 && { category: categoryId }),
    };

    dispatch(fetchPizzas(params));
    window.scrollTo(0, 0);
  };

  React.useEffect(() => {
    getPizzas();
    if (isMounted.current) {
      const queryString = qs.stringify({
        sortProperty: sort.sortProperty,
        categoryId,
        currentPage,
      });

      navigate(`?${queryString}`);
    }
    isMounted.current = true;
  }, [categoryId, sort.sortProperty, searchValue, currentPage]);

  React.useEffect(() => {
    if (window.location.search) {
      const params = qs.parse(window.location.search.substring(1)) as {
        sortProperty?: SortProperty;
        categoryId?: string;
        currentPage?: string;
      };

      const sortObj = list.find(
        (obj) => obj.sortProperty === params.sortProperty
      );

      dispatch(
        setFilters({
          categoryId: params.categoryId ? Number(params.categoryId) : 0,
          currentPage: params.currentPage ? Number(params.currentPage) : 1,
          sort: sortObj || {
            name: 'популярности',
            sortProperty: 'rating',
          },
          searchValue: '',
        })
      );
      isSearch.current = true;
    }
  }, [dispatch]);

  React.useEffect(() => {
    if (!isSearch.current) {
      getPizzas();
    }
    isSearch.current = false;
  }, [categoryId, sort.sortProperty, searchValue, currentPage]);

  const pizzaz = items.map((obj: any) => (
    <Link key={obj.id} to={`/pizza/${obj.id}`}>
      <PizzaBlock {...obj} />
    </Link>
  ));
  const skeletons = [...new Array(6)]?.map((_, index) => (
    <Skeleton key={index} />
  ));

  return (
    <div className="container">
      <div className="content__top">
        <Categories value={categoryId} onChangeCategory={onChangeCategory} />
        <Sort />
      </div>
      <h2 className="content__title">Все пиццы</h2>

      {status === 'failed' ? (
        <div className="content__error-info">
          <h2> Произошла ошибка 😕</h2>
          <p>
            К сожалению, не удалось получить питсы. Попробуйте повторить попытку
            позже.
          </p>
        </div>
      ) : (
        <div className="content__items">
          {status === 'loading' ? skeletons : pizzaz}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        categoryId={categoryId}
        onChangePage={onChangePage}
      />
    </div>
  );
};

export default Home;
