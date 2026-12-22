import test from 'node:test';
import assert from 'node:assert/strict';
import { pages, password, alphabets, resized, records } from '../src/core.js';

test('page selections preserve order, ranges and repeated pages',()=>{
  assert.deepEqual(pages('4, 1-3, 1',4),[3,0,1,2,0]);
});
test('reject invalid ranges and unbounded copies',()=>{
  for(const text of ['','-1','1,','0','5','3-2','1.5','a','2-5'])assert.throws(()=>pages(text,4));
  assert.throws(()=>pages('1-500,2',500));
});
test('passwords contain every requested class and exclude unselected classes',()=>{
  for(let mask=1;mask<16;mask++){
    const keys=Object.keys(alphabets).filter((key,i)=>mask&(1<<i));
    const value=password(24,keys);
    assert.equal(value.length,24);
    for(const [key,set] of Object.entries(alphabets))assert.equal([...value].some(ch=>set.includes(ch)),keys.includes(key));
  }
  assert.throws(()=>password(20,[]));assert.throws(()=>password(0,['upper']));
});
test('aspect ratio and pixel budget',()=>{
  assert.deepEqual(resized(900,600,300),[300,200]);
  assert.throws(()=>resized(1,1,8192));assert.throws(()=>resized(2,4,0));
});
test('headers and values stay literal, including leading zeros',()=>{
  assert.deepEqual(records([[' name ','id'],['Taylor','007']]),[{name:'Taylor',id:'007'}]);
  assert.throws(()=>records([['id','id'],['1','2']]));
  assert.throws(()=>records([['name'],['a','b']]));
  assert.throws(()=>records([[''],['a']]));
});
